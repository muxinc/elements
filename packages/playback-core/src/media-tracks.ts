import Hls from './hls';

// Derived from the media-tracks globals rather than imported: playback-core
// doesn't depend on media-tracks directly.
type VideoTrack = ReturnType<HTMLMediaElement['addVideoTrack']>;
type VideoRendition = ReturnType<VideoTrack['addRendition']>;

type MediaTracksLevel = {
  url: string[];
  width?: number;
  height?: number;
  videoCodec?: string;
  bitrate?: number;
};

type MediaTracksAudioTrack = {
  id: number;
  default?: boolean;
  name?: string;
  lang?: string;
};

// hls.js hands out new level objects whenever its level set changes, and a
// content-steering pathway switch (e.g. failing over between the redundant
// copies of a multi-CDN manifest) replaces every URL. A level is therefore
// matched to its rendition by the encoding attributes both of them carry.
const getRenditionKey = (width?: number, height?: number, codec?: string, bitrate?: number) =>
  `${width}x${height}|${codec}|${bitrate}`;

const getAudioTrackKind = (audioTrack: MediaTracksAudioTrack) => (audioTrack.default ? 'main' : 'alternative');

export function setupMediaTracks(
  customMediaEl: HTMLMediaElement,
  hls: Pick<
    Hls,
    | 'audioTrack'
    | 'audioTracks'
    | 'autoLevelEnabled'
    | 'manualLevel'
    | 'nextLevel'
    | 'levels'
    | 'on'
    | 'once'
    | 'off'
    | 'trigger'
  >
) {
  if (!('videoTracks' in customMediaEl)) return;

  let currentVideoTrack: VideoTrack | undefined;

  hls.on(Hls.Events.MANIFEST_PARSED, function (_event, data) {
    removeAllMediaTracks();

    const videoTrack = customMediaEl.addVideoTrack('main');
    videoTrack.selected = true;
    currentVideoTrack = videoTrack;

    for (const [id, level] of data.levels.entries()) {
      const videoRendition = videoTrack.addRendition(
        level.url[0],
        level.width,
        level.height,
        level.videoCodec,
        level.bitrate
      );

      // The rendition id is the hls.js level index. LEVELS_UPDATED keeps it in step.
      videoRendition.id = `${id}`;
    }
  });

  // hls.js re-emits this whenever the active audio group changes: an ABR switch
  // between renditions with different AUDIO groups, or a pathway (CDN) switch on
  // a redundant-streams manifest, where every copy has its own groups. Skip the
  // rebuild when the set is unchanged so the list (and its selection) survives.
  hls.on(Hls.Events.AUDIO_TRACKS_UPDATED, function (_event, data) {
    if (audioTracksMatch(data.audioTracks)) return;

    removeAudioTracks();

    for (const a of data.audioTracks) {
      const audioTrack = customMediaEl.addAudioTrack(getAudioTrackKind(a), a.name, a.lang);
      audioTrack.id = `${a.id}`;
    }
  });

  // `enabled` follows the engine's switch events rather than being seeded from
  // `.default`: hls.js already carries a selection across audio groups and
  // re-announces it here. Seeding from `.default` would fire a `change` that
  // reverted the user's language on every group switch.
  const onAudioTrackSwitch = (_event: string, data: { id: number }) => {
    const selectedId = `${data.id}`;
    for (const audioTrack of customMediaEl.audioTracks) {
      audioTrack.enabled = audioTrack.id === selectedId;
    }
  };

  hls.on(Hls.Events.AUDIO_TRACK_SWITCHING, onAudioTrackSwitch);
  hls.on(Hls.Events.AUDIO_TRACK_SWITCHED, onAudioTrackSwitch);

  // hls.js numbers audio track ids per audio group, so compare the identifying
  // attributes rather than relying on object identity or ids alone.
  const audioTracksMatch = (hlsAudioTracks: MediaTracksAudioTrack[]) => {
    const currentTracks = [...customMediaEl.audioTracks];
    if (currentTracks.length !== hlsAudioTracks.length) return false;

    return hlsAudioTracks.every((a, index) => {
      const audioTrack = currentTracks[index];
      return (
        audioTrack?.id === `${a.id}` &&
        audioTrack.kind === getAudioTrackKind(a) &&
        audioTrack.label === (a.name ?? '') &&
        audioTrack.language === (a.lang ?? '')
      );
    });
  };

  const switchAudioTrack = () => {
    // `enabled` is not exclusive like video `selected`, so prefer a newly
    // enabled track over the one that is already playing.
    const enabledTracks = [...customMediaEl.audioTracks].filter((t) => t.enabled);
    const selectedTrack = enabledTracks.find((t) => Number(t.id) !== hls.audioTrack) ?? enabledTracks[0];
    if (!selectedTrack?.id) return;

    // Cast to number, hls.js uses numeric id's.
    const audioTrackId = Number(selectedTrack.id);
    const availableIds = hls.audioTracks.map((t) => t.id);
    if (audioTrackId !== hls.audioTrack && availableIds.includes(audioTrackId)) {
      hls.audioTrack = audioTrackId;
    }

    // Disable the rest so future change events resolve unambiguously.
    for (const track of enabledTracks) {
      if (track !== selectedTrack) track.enabled = false;
    }
  };

  customMediaEl.audioTracks.addEventListener('change', switchAudioTrack);

  // Fired when hls.js removes a level (`removeLevel()`, e.g. after a codec or key
  // error) and when it switches pathway (content steering, or failover between
  // the redundant copies of a multi-CDN manifest). Either way the incoming levels
  // are new objects and hls.js has renumbered them, so the renditions are
  // reconciled against them: matching encodes reuse their rendition (keeping its
  // selection), ids are renumbered to the current level indexes, renditions for
  // dropped levels are removed and new levels get new renditions.
  hls.on(Hls.Events.LEVELS_UPDATED, function (_event, data) {
    const videoTrack = currentVideoTrack;
    if (!videoTrack) return;

    const levels = data.levels as MediaTracksLevel[];
    const levelKeys = levels.map((level) =>
      getRenditionKey(level.width, level.height, level.videoCodec, level.bitrate)
    );

    // A queue per key, so levels that share every attribute each claim a rendition of their own.
    const renditionsByKey = new Map<string, VideoRendition[]>();
    for (const rendition of customMediaEl.videoRenditions) {
      const key = getRenditionKey(rendition.width, rendition.height, rendition.codec, rendition.bitrate);
      renditionsByKey.set(key, [...(renditionsByKey.get(key) ?? []), rendition]);
    }

    // Levels that share every attribute are told apart by hls.js's own manual
    // level, which it keeps pointing at the picked level (renumbered after a
    // removal, -1 if the picked level was dropped). The selected rendition is
    // reserved for that level so a manual pick stays on the same level.
    const manualLevel = hls.manualLevel;
    const selectedRendition = [...customMediaEl.videoRenditions].find((rendition) => rendition.selected);
    const reserved =
      selectedRendition &&
      manualLevel >= 0 &&
      levelKeys[manualLevel] ===
        getRenditionKey(
          selectedRendition.width,
          selectedRendition.height,
          selectedRendition.codec,
          selectedRendition.bitrate
        )
        ? selectedRendition
        : undefined;
    if (reserved) {
      const queue = renditionsByKey.get(levelKeys[manualLevel])!;
      queue.splice(queue.indexOf(reserved), 1);
    }
    // hls.js is back in auto (it dropped the picked level), so the pick is
    // cleared rather than letting an identical surviving level inherit it.
    if (selectedRendition && manualLevel < 0) selectedRendition.selected = false;

    const current = new Set<VideoRendition>();
    for (const [index, level] of levels.entries()) {
      const reused = index === manualLevel && reserved ? reserved : renditionsByKey.get(levelKeys[index])?.shift();
      const rendition =
        reused ?? videoTrack.addRendition(level.url[0], level.width, level.height, level.videoCodec, level.bitrate);

      // A pathway switch replaces the level's URL.
      if (reused) rendition.src = level.url[0];
      rendition.id = `${index}`;
      current.add(rendition);
    }

    // Snapshot first: removeRendition mutates the collection being walked.
    for (const rendition of [...customMediaEl.videoRenditions]) {
      if (!current.has(rendition)) videoTrack.removeRendition(rendition);
    }

    // hls.js rewrites its own manual level when it drops one, so re-assert the
    // selection against the new numbering. Removing the picked rendition fires no
    // `change`, and this is what returns the engine to auto.
    switchRendition();
  });

  // hls.js doesn't support enabling multiple renditions.
  //
  // 1. if no rendition is selected it's auto selection.
  // 2. if 1 of the renditions is selected, lock hls.js to its level.
  const switchRendition = () => {
    // The id carries the hls.js level index, which only coincides with the list
    // position while the two are in step.
    const renditions = customMediaEl.videoRenditions;
    const selected = renditions[renditions.selectedIndex];
    const level = selected?.id ? Number(selected.id) : renditions.selectedIndex;

    // The `nextLevel` getter reports the next buffered fragment's level, not the
    // requested one, so compare against `manualLevel` (-1 in auto mode).
    if (level !== hls.manualLevel) {
      hls.nextLevel = level;
    }
  };

  customMediaEl.videoRenditions?.addEventListener('change', switchRendition);

  const removeVideoTracks = () => {
    for (const videoTrack of customMediaEl.videoTracks) {
      customMediaEl.removeVideoTrack(videoTrack);
    }
    currentVideoTrack = undefined;
  };

  const removeAudioTracks = () => {
    for (const audioTrack of customMediaEl.audioTracks) {
      customMediaEl.removeAudioTrack(audioTrack);
    }
  };

  const removeAllMediaTracks = () => {
    removeVideoTracks();
    removeAudioTracks();
  };

  // NOTE: Since this is only relevant for hls, using destroying event (CJP).
  hls.once(Hls.Events.DESTROYING, () => {
    removeAllMediaTracks();
    hls.off(Hls.Events.AUDIO_TRACK_SWITCHING, onAudioTrackSwitch);
    hls.off(Hls.Events.AUDIO_TRACK_SWITCHED, onAudioTrackSwitch);
    customMediaEl.audioTracks?.removeEventListener('change', switchAudioTrack);
    customMediaEl.videoRenditions?.removeEventListener('change', switchRendition);
  });
}
