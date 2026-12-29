/* ==========================================================================
   SONORA – Structured Music Catalogue (catalogue.js)
   5 Original Playable Instrumental Tracks in assets/audio/ & assets/artwork/
   ========================================================================== */

window.SONORA_CATALOGUE = {
  musicLanguages: [
    'Tamil', 'English', 'Hindi', 'Telugu', 'Malayalam', 'Kannada',
    'Bengali', 'Punjabi', 'Spanish', 'Korean', 'Japanese', 'French', 'German'
  ],

  genres: [
    'Romantic songs',
    'Love melodies',
    'Pop',
    'Hip-hop',
    'Rap',
    'Rock',
    'Classical',
    'Folk',
    'Devotional',
    'Dance',
    'Sad songs',
    'Trending music'
  ],

  supportedAudioFormats: ['.mp3', '.ogg', '.wav'],

  tracks: [
    {
      id: 'trk-inst-1',
      title: 'Midnight Horizon',
      artist: 'SONORA Ensemble',
      album: 'Nocturne Reflections',
      language: 'English',
      genre: 'Classical',
      moods: ['Dreamy', 'Peaceful'],
      duration: 28,
      isTrending: true,
      isNewRelease: true,
      source: 'SONORA Original Instrumental',
      license: 'Original Royalty-Free (CC0)',
      audioUrl: 'assets/audio/midnight-horizon.wav',
      artwork: 'assets/artwork/midnight-horizon.svg',
      colors: ['#1e1b4b', '#7c3aed', '#38bdf8'],
      lyrics: []
    },
    {
      id: 'trk-inst-2',
      title: 'Emerald Breeze',
      artist: 'Kaveri Acoustic',
      album: 'Monsoon Strings',
      language: 'Tamil',
      genre: 'Love melodies',
      moods: ['Peaceful', 'Romantic'],
      duration: 26,
      isTrending: true,
      isNewRelease: true,
      source: 'SONORA Original Instrumental',
      license: 'Original Royalty-Free (CC0)',
      audioUrl: 'assets/audio/emerald-breeze.wav',
      artwork: 'assets/artwork/emerald-breeze.svg',
      colors: ['#064e3b', '#10b981', '#34d399'],
      lyrics: []
    },
    {
      id: 'trk-inst-3',
      title: 'Golden Pulse',
      artist: 'Aria Synthworks',
      album: 'Neon Daylight',
      language: 'English',
      genre: 'Pop',
      moods: ['Happy', 'Energetic'],
      duration: 24,
      isTrending: true,
      isNewRelease: true,
      source: 'SONORA Original Instrumental',
      license: 'Original Royalty-Free (CC0)',
      audioUrl: 'assets/audio/golden-pulse.wav',
      artwork: 'assets/artwork/golden-pulse.svg',
      colors: ['#7c2d12', '#f97316', '#fbbf24'],
      lyrics: []
    },
    {
      id: 'trk-inst-4',
      title: 'Lotus Rain',
      artist: 'Raga Ambient',
      album: 'Dawn Meditation',
      language: 'Hindi',
      genre: 'Devotional',
      moods: ['Focused', 'Peaceful'],
      duration: 30,
      isTrending: true,
      isNewRelease: false,
      source: 'SONORA Original Instrumental',
      license: 'Original Royalty-Free (CC0)',
      audioUrl: 'assets/audio/lotus-rain.wav',
      artwork: 'assets/artwork/lotus-rain.svg',
      colors: ['#831843', '#ec4899', '#22d3ee'],
      lyrics: []
    },
    {
      id: 'trk-inst-5',
      title: 'Ocean Drift',
      artist: 'Solstice Duo',
      album: 'Coastal Echoes',
      language: 'Spanish',
      genre: 'Sad songs',
      moods: ['Dreamy', 'Adventurous'],
      duration: 26,
      isTrending: true,
      isNewRelease: true,
      source: 'SONORA Original Instrumental',
      license: 'Original Royalty-Free (CC0)',
      audioUrl: 'assets/audio/ocean-drift.wav',
      artwork: 'assets/artwork/ocean-drift.svg',
      colors: ['#0c4a6e', '#14b8a6', '#38bdf8'],
      lyrics: []
    }
  ]
};
