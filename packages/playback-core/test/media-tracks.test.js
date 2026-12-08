import { assert } from '@open-wc/testing';
import { MediaTracksMixin } from 'media-tracks';
import { Hls } from '../src/index.ts';
import { setupMediaTracks } from '../src/media-tracks.ts';

class TracksTestElement extends MediaTracksMixin(class extends HTMLElement {}) {}
customElements.define('media-tracks-test-element', TracksTestElement);

const tick = () => new Promise((resolve) => setTimeout(resolve));

// A stand-in for the parts of hls.js setupMediaTracks touches.
function createFakeHls() {
  const listeners = new Map();
  const hls = {
    levels: [],
    audioTracks: [],
    manualLevel: -1,
    nextLevelWrites: [],
    audioTrackWrites: [],
    _audioTrack: 0,
    get audioTrack() {
      return this._audioTrack;
    },
    set audioTrack(id) {
      this._audioTrack = id;
      this.audioTrackWrites.push(id);
    },
    get nextLevel() {
      return this.manualLevel;
    },
    set nextLevel(level) {
      this.manualLevel = level;
      this.nextLevelWrites.push(level);
    },
    on(event, fn) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event).add(fn);
    },
    once(event, fn) {
      const wrapped = (...args) => {
        hls.off(event, wrapped);
        fn(...args);
      };
      hls.on(event, wrapped);
    },
    off(event, fn) {
      listeners.get(event)?.delete(fn);
    },
    trigger(event, data) {
      for (const fn of [...(listeners.get(event) ?? [])]) fn(event, data);
    },
  };
  return hls;
}

const level = (height, bitrate, pathway = 'a') => ({
  url: [`https://${pathway}.example.com/${height}.m3u8`],
  width: Math.round((height * 16) / 9),
  height,
  videoCodec: 'avc1.64001f',
  bitrate,
});

const LADDER = [level(270, 500_000), level(360, 1_000_000), level(540, 2_000_000), level(720, 4_000_000)];
// The same encodes on another pathway: new objects, new URLs, same order.
const OTHER_PATHWAY = LADDER.map((l) => ({ ...l, url: [l.url[0].replace('a.example', 'b.example')] }));

const audioTrack = (id, lang, groupId, isDefault = false) => ({
  id,
  name: lang,
  lang,
  groupId,
  default: isDefault,
});
const audioGroup = (groupId) => [
  audioTrack(0, 'en', groupId, true),
  audioTrack(1, 'fr', groupId),
  audioTrack(2, 'es', groupId),
];

describe('setupMediaTracks', function () {
  let el;
  let hls;

  beforeEach(() => {
    el = document.createElement('media-tracks-test-element');
    document.body.append(el);
    hls = createFakeHls();
    setupMediaTracks(el, hls);
    hls.levels = LADDER;
    hls.trigger(Hls.Events.MANIFEST_PARSED, { levels: LADDER, audioTracks: [] });
  });

  afterEach(() => {
    hls.trigger(Hls.Events.DESTROYING);
    el.remove();
  });

  const renditionSummary = () => [...el.videoRenditions].map((r) => `${r.id}:${r.height}`);

  describe('video renditions', () => {
    it('mirrors manifest levels, with ids equal to the level indexes', () => {
      assert.deepEqual(renditionSummary(), ['0:270', '1:360', '2:540', '3:720']);
    });

    it('keeps every rendition across a pathway switch', async () => {
      const before = [...el.videoRenditions];
      hls.trigger(Hls.Events.LEVELS_UPDATED, { levels: OTHER_PATHWAY });
      await tick();

      assert.deepEqual(renditionSummary(), ['0:270', '1:360', '2:540', '3:720']);
      assert.deepEqual([...el.videoRenditions], before, 'reuses the same rendition objects');
    });

    it('points reused renditions at the new pathway URLs', async () => {
      hls.trigger(Hls.Events.LEVELS_UPDATED, { levels: OTHER_PATHWAY });
      await tick();

      assert.deepEqual(
        [...el.videoRenditions].map((r) => r.src),
        OTHER_PATHWAY.map((l) => l.url[0])
      );
    });

    it('keeps a manual pick on a duplicate encode when hls.js drops its twin', async () => {
      // Two levels with identical encoding attributes (e.g. differing only by audio group).
      const twin = { ...LADDER[2], url: ['https://a.example.com/540-twin.m3u8'] };
      const levels = [LADDER[0], LADDER[1], LADDER[2], twin, LADDER[3]];
      hls.trigger(Hls.Events.MANIFEST_PARSED, { levels, audioTracks: [] });
      await tick();

      el.videoRenditions.selectedIndex = 3; // the second 540p
      await tick();
      assert.equal(hls.manualLevel, 3);

      // hls.js removes the first 540p and renumbers its manual level.
      hls.manualLevel = 2;
      hls.trigger(Hls.Events.LEVELS_UPDATED, { levels: [LADDER[0], LADDER[1], twin, LADDER[3]] });
      await tick();

      const selected = el.videoRenditions[el.videoRenditions.selectedIndex];
      assert.equal(selected?.height, 540, 'the 540p pick survives');
      assert.equal(selected?.id, '2');
      assert.equal(hls.manualLevel, 2, 'stays manual');
    });

    it('keeps a manual selection across a pathway switch without touching the engine', async () => {
      el.videoRenditions.selectedIndex = 2;
      await tick();
      assert.equal(hls.manualLevel, 2);
      const writes = hls.nextLevelWrites.length;

      hls.trigger(Hls.Events.LEVELS_UPDATED, { levels: OTHER_PATHWAY });
      await tick();

      assert.equal(el.videoRenditions.selectedIndex, 2);
      assert.equal(hls.manualLevel, 2);
      assert.equal(hls.nextLevelWrites.length, writes, 'no extra engine write');
    });

    it('drops the removed level and renumbers the survivors', async () => {
      hls.trigger(Hls.Events.LEVELS_UPDATED, { levels: [LADDER[0], LADDER[2], LADDER[3]] });
      await tick();

      assert.deepEqual(renditionSummary(), ['0:270', '1:540', '2:720']);
    });

    it('keeps a manual selection on the same encode after a lower level is removed', async () => {
      el.videoRenditions.selectedIndex = 2; // 540p
      await tick();

      // hls.js renumbers its own manual level when it drops one.
      hls.manualLevel = 1;
      hls.trigger(Hls.Events.LEVELS_UPDATED, { levels: [LADDER[0], LADDER[2], LADDER[3]] });
      await tick();

      const selected = el.videoRenditions[el.videoRenditions.selectedIndex];
      assert.equal(selected.height, 540);
      assert.equal(selected.id, '1');
      assert.equal(hls.manualLevel, 1);
    });

    it('keeps a manual pick on the same duplicate when hls.js drops a later twin', async () => {
      const twinB = { ...LADDER[2], url: ['https://a.example.com/540-b.m3u8'] };
      const twinC = { ...LADDER[2], url: ['https://a.example.com/540-c.m3u8'] };
      hls.trigger(Hls.Events.MANIFEST_PARSED, {
        levels: [LADDER[0], LADDER[1], LADDER[2], twinB, twinC, LADDER[3]],
        audioTracks: [],
      });
      await tick();

      el.videoRenditions.selectedIndex = 3; // the middle 540p
      await tick();
      assert.equal(hls.manualLevel, 3);
      const picked = el.videoRenditions[3];
      const writes = hls.nextLevelWrites.length;

      // hls.js removes the last 540p; the picked level keeps index 3.
      hls.trigger(Hls.Events.LEVELS_UPDATED, { levels: [LADDER[0], LADDER[1], LADDER[2], twinB, LADDER[3]] });
      await tick();

      const selected = el.videoRenditions[el.videoRenditions.selectedIndex];
      assert.equal(selected, picked, 'the same rendition stays selected');
      assert.equal(selected.id, '3');
      assert.equal(selected.src, twinB.url[0]);
      assert.equal(hls.manualLevel, 3);
      assert.equal(hls.nextLevelWrites.length, writes, 'no engine write');
    });

    it('returns to auto when hls.js drops a picked duplicate, without locking its twin', async () => {
      const twin = { ...LADDER[2], url: ['https://a.example.com/540-twin.m3u8'] };
      hls.trigger(Hls.Events.MANIFEST_PARSED, {
        levels: [LADDER[0], LADDER[1], LADDER[2], twin, LADDER[3]],
        audioTracks: [],
      });
      await tick();

      el.videoRenditions.selectedIndex = 2; // the first 540p
      await tick();
      assert.equal(hls.manualLevel, 2);
      const writes = hls.nextLevelWrites.length;

      // hls.js drops the picked level and goes back to auto.
      hls.manualLevel = -1;
      hls.trigger(Hls.Events.LEVELS_UPDATED, { levels: [LADDER[0], LADDER[1], twin, LADDER[3]] });
      await tick();

      assert.equal(el.videoRenditions.selectedIndex, -1, 'nothing selected');
      assert.equal(hls.manualLevel, -1, 'stays in auto');
      assert.equal(hls.nextLevelWrites.length, writes, 'no engine write');
    });

    it('selects the hls.js level by rendition id once ids and positions differ', async () => {
      hls.trigger(Hls.Events.LEVELS_UPDATED, { levels: [LADDER[0], LADDER[2], LADDER[3]] });
      await tick();

      el.videoRenditions.selectedIndex = 2; // 720p, now level 2
      await tick();

      assert.equal(hls.manualLevel, 2);
    });

    it('returns the engine to auto when hls.js drops the selected level', async () => {
      el.videoRenditions.selectedIndex = 1; // 360p
      await tick();

      hls.manualLevel = -1;
      hls.trigger(Hls.Events.LEVELS_UPDATED, { levels: [LADDER[0], LADDER[2], LADDER[3]] });
      await tick();

      assert.equal(el.videoRenditions.selectedIndex, -1);
      assert.equal(hls.manualLevel, -1);
    });

    it('adds renditions for levels it has not seen', async () => {
      const extra = level(1080, 6_000_000);
      hls.trigger(Hls.Events.LEVELS_UPDATED, { levels: [...LADDER, extra] });
      await tick();

      assert.deepEqual(renditionSummary(), ['0:270', '1:360', '2:540', '3:720', '4:1080']);
    });
  });

  describe('audio tracks', () => {
    const enabledLanguages = () => [...el.audioTracks].filter((t) => t.enabled).map((t) => t.language);

    beforeEach(async () => {
      hls.audioTracks = audioGroup('audio-hi');
      hls.trigger(Hls.Events.AUDIO_TRACKS_UPDATED, { audioTracks: hls.audioTracks });
      hls.trigger(Hls.Events.AUDIO_TRACK_SWITCHING, { id: 0 });
      await tick();
      hls.audioTrackWrites.length = 0;
    });

    it('mirrors the current audio group and enables the track hls.js selected', () => {
      assert.deepEqual(
        [...el.audioTracks].map((t) => `${t.id}:${t.language}`),
        ['0:en', '1:fr', '2:es']
      );
      assert.deepEqual(enabledLanguages(), ['en']);
    });

    it('forwards a user selection to hls.audioTrack', async () => {
      for (const t of el.audioTracks) t.enabled = t.language === 'fr';
      await tick();

      assert.deepEqual(hls.audioTrackWrites, [1]);
    });

    it('keeps the selected language when an audio group switch re-announces the same tracks', async () => {
      for (const t of el.audioTracks) t.enabled = t.language === 'fr';
      await tick();
      hls.audioTrackWrites.length = 0;

      // An ABR or pathway switch moves to another audio group. hls.js carries the
      // language over on its own and re-announces it.
      hls.audioTracks = audioGroup('audio-lo');
      hls.trigger(Hls.Events.AUDIO_TRACKS_UPDATED, { audioTracks: hls.audioTracks });
      hls.trigger(Hls.Events.AUDIO_TRACK_SWITCHING, { id: 1 });
      await tick();

      assert.deepEqual(enabledLanguages(), ['fr']);
      assert.deepEqual(hls.audioTrackWrites, [], 'does not write the default back to hls.js');
    });

    it('does not write back when hls.js switches to an earlier track', async () => {
      for (const t of el.audioTracks) t.enabled = t.language === 'es';
      await tick();
      hls.audioTrackWrites.length = 0;

      // hls.js updates its own track id before announcing the switch.
      hls._audioTrack = 0;
      hls.trigger(Hls.Events.AUDIO_TRACK_SWITCHING, { id: 0 });
      await tick();

      assert.deepEqual(enabledLanguages(), ['en']);
      assert.deepEqual(hls.audioTrackWrites, [], 'does not restore the previous track');
      assert.equal(hls.audioTrack, 0);
    });

    it('rebuilds the list when the track set changes', async () => {
      hls.audioTracks = [audioTrack(0, 'en', 'other', true), audioTrack(1, 'de', 'other')];
      hls.trigger(Hls.Events.AUDIO_TRACKS_UPDATED, { audioTracks: hls.audioTracks });
      hls.trigger(Hls.Events.AUDIO_TRACK_SWITCHED, { id: 0 });
      await tick();

      assert.deepEqual(
        [...el.audioTracks].map((t) => `${t.id}:${t.language}`),
        ['0:en', '1:de']
      );
      assert.deepEqual(enabledLanguages(), ['en']);
    });
  });
});
