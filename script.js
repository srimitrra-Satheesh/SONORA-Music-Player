/* ==========================================================================
   SONORA – Your World of Music
   Independent Music Streaming App:
   HTML5 Audio Engine, Vocal-Formant Synthesis, Queue Management,
   Media Session Background Playback, 10-Language UI & 6 Live Themes
   ========================================================================== */

(() => {
  'use strict';

  const CATALOGUE = window.SONORA_CATALOGUE || { tracks: [], musicLanguages: [], genres: [] };
  const TRACKS = CATALOGUE.tracks;
  const MUSIC_LANGUAGES = CATALOGUE.musicLanguages;
  const CATEGORIES = CATALOGUE.genres;

  /* ---------- Storage Keys & Defaults ---------- */
  const STORAGE_KEYS = {
    THEME: 'sonora_theme',
    LANG: 'sonora_lang',
    VOLUME: 'sonora_volume',
    AUTOPLAY: 'sonora_autoplay',
    ANIMATIONS: 'sonora_animations',
    EQUALIZER: 'sonora_equalizer',
    FAVORITES: 'sonora_favorites',
    RECENT: 'sonora_recent',
    PLAYLISTS: 'sonora_playlists'
  };

  const DEFAULT_SETTINGS = {
    theme: 'midnight-galaxy',
    lang: 'en',
    volume: 80,
    autoplay: true,
    animations: true,
    equalizer: true
  };

  /* ---------- Themes Metadata ---------- */
  const THEMES = [
    { id: 'midnight-galaxy', nameKey: 'themes.midnight', descKey: 'themes.midnightDesc', bg: 'linear-gradient(135deg, #1d154b, #070b19)', swatches: ['#070b19', '#7c3aed', '#38bdf8'] },
    { id: 'aurora-dreams', nameKey: 'themes.aurora', descKey: 'themes.auroraDesc', bg: 'linear-gradient(135deg, #3b0764, #160a2c)', swatches: ['#120821', '#ec4899', '#22d3ee'] },
    { id: 'sunset-vibes', nameKey: 'themes.sunset', descKey: 'themes.sunsetDesc', bg: 'linear-gradient(135deg, #4c1d18, #1c0c0a)', swatches: ['#1c0c0a', '#f97316', '#fbbf24'] },
    { id: 'ocean-breeze', nameKey: 'themes.ocean', descKey: 'themes.oceanDesc', bg: 'linear-gradient(135deg, #0c4a6e, #041824)', swatches: ['#041824', '#14b8a6', '#38bdf8'] },
    { id: 'minimal-white', nameKey: 'themes.minimal', descKey: 'themes.minimalDesc', bg: 'linear-gradient(135deg, #e0f2fe, #f8fafc)', swatches: ['#f8fafc', '#2563eb', '#0ea5e9'] },
    { id: 'forest-rhythm', nameKey: 'themes.forest', descKey: 'themes.forestDesc', bg: 'linear-gradient(135deg, #064e3b, #041911)', swatches: ['#041911', '#10b981', '#34d399'] }
  ];

  const MOODS = [
    { id: 'Happy', emoji: '☀️', gradient: 'linear-gradient(135deg, #f59e0b, #f97316)' },
    { id: 'Sad', emoji: '🌧️', gradient: 'linear-gradient(135deg, #334155, #1e293b)' },
    { id: 'Energetic', emoji: '⚡', gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)' },
    { id: 'Peaceful', emoji: '🌿', gradient: 'linear-gradient(135deg, #10b981, #059669)' },
    { id: 'Romantic', emoji: '💫', gradient: 'linear-gradient(135deg, #f43f5e, #be185d)' },
    { id: 'Focused', emoji: '🎧', gradient: 'linear-gradient(135deg, #2563eb, #0284c7)' },
    { id: 'Dreamy', emoji: '🌙', gradient: 'linear-gradient(135deg, #6366f1, #a855f7)' },
    { id: 'Adventurous', emoji: '🧭', gradient: 'linear-gradient(135deg, #0d9488, #0ea5e9)' }
  ];

  /* ---------- 10-Language i18n Translations ---------- */
  const I18N = {
    en: {
      'brand.tagline': 'Every Language. Every Mood. One Rhythm.',
      'brand.taglineShort': 'Your World of Music',
      'nav.home': 'Home',
      'nav.discover': 'Discover',
      'nav.library': 'Library',
      'nav.moods': 'Mood Explorer',
      'nav.themes': 'Theme Studio',
      'nav.settings': 'Settings',
      'sidebar.playlists': 'Your Playlists',
      'search.placeholder': 'Search songs, artists, albums, languages, genres...',
      'player.nowPlaying': 'Now Playing',
      'player.lyrics': 'Original Lyrics',
      'queue.title': 'Up Next Queue',
      'queue.clear': 'Clear',
      'queue.playNext': 'Play Next',
      'queue.addToQueue': 'Add to Queue',
      'queue.empty': 'Your queue is empty. Add songs to listen next!',
      'discover.title': 'Discover Music',
      'discover.subtitle': 'Explore 13 music languages, 12 genres, trending tracks, and new releases.',
      'discover.languages': 'Browse by Music Language',
      'discover.genres': 'Browse by Genre',
      'discover.newReleases': 'New Releases',
      'discover.popularArtists': 'Popular Artists',
      'discover.featuredAlbums': 'Featured Albums',
      'home.welcomeTitle': 'Your World of Music Awaits',
      'home.featuredAlbum': 'Featured Album',
      'home.featuredDesc': 'An atmospheric blend of vocal harmonies, acoustic strings, and soulful melodies across 13 languages.',
      'home.categories': 'Browse Genres',
      'home.trending': 'Trending Tracks',
      'home.recentlyPlayed': 'Recently Played',
      'home.popularPlaylists': 'Popular Playlists',
      'home.dailyDiscovery': 'Daily Music Discovery',
      'greeting.morning': 'Good Morning',
      'greeting.afternoon': 'Good Afternoon',
      'greeting.evening': 'Good Evening',
      'actions.playNow': 'Play Now',
      'actions.playAll': 'Play All',
      'actions.exploreMoods': 'Explore Moods',
      'actions.seeAll': 'See All',
      'actions.cancel': 'Cancel',
      'actions.create': 'Create',
      'actions.add': 'Add',
      'actions.remove': 'Remove',
      'actions.delete': 'Delete',
      'library.title': 'Music Library',
      'library.subtitle': 'All your tracks, albums, artists, favorites, and custom playlists.',
      'library.createPlaylist': 'Create Playlist',
      'library.playlistName': 'Playlist Name',
      'library.playlistPlaceholder': 'Late Night Vibes...',
      'library.addToPlaylist': 'Add to Playlist',
      'library.tabs.all': 'All Songs',
      'library.tabs.albums': 'Albums',
      'library.tabs.artists': 'Artists',
      'library.tabs.recent': 'Recently Played',
      'library.tabs.favorites': 'Favorites',
      'library.tabs.playlists': 'Custom Playlists',
      'library.filterCategory': 'Genre',
      'library.allCategories': 'All Genres',
      'library.sortBy': 'Sort By',
      'library.sortDefault': 'Featured Order',
      'library.sortTitleAsc': 'Title (A–Z)',
      'library.sortTitleDesc': 'Title (Z–A)',
      'library.sortArtistAsc': 'Artist (A–Z)',
      'library.tracksCount': 'tracks',
      'library.emptyFav': 'No favorite tracks yet. Tap the heart icon on any song!',
      'library.emptyRecent': 'Start playing a track to see your listening history here.',
      'library.emptyPlaylists': 'No custom playlists yet. Create one to organize your vibe!',
      'library.emptySearch': 'No tracks match your current search or filter.',
      'moods.title': 'Mood Explorer',
      'moods.subtitle': 'Choose how you feel and let SONORA curate the perfect soundscape.',
      'moods.selectedMood': 'Selected Mood',
      'themes.title': 'Theme Studio',
      'themes.subtitle': "Personalize SONORA's atmosphere with live animated themes.",
      'themes.active': 'Active',
      'themes.midnight': 'Midnight Galaxy',
      'themes.midnightDesc': 'Dark navy, violet & electric blue',
      'themes.aurora': 'Aurora Dreams',
      'themes.auroraDesc': 'Purple, pink & cyan gradients',
      'themes.sunset': 'Sunset Vibes',
      'themes.sunsetDesc': 'Orange, coral & golden yellow',
      'themes.ocean': 'Ocean Breeze',
      'themes.oceanDesc': 'Turquoise, blue & aqua',
      'themes.minimal': 'Minimal White',
      'themes.minimalDesc': 'Elegant white, grey & soft blue',
      'themes.forest': 'Forest Rhythm',
      'themes.forestDesc': 'Deep green, emerald & mint',
      'settings.title': 'Settings & Personalization',
      'settings.subtitle': 'Customize language, theme, audio playback, and visual effects.',
      'settings.appearance': 'Language & Appearance',
      'settings.language': 'Interface Language',
      'settings.languageDesc': 'Translates menus, controls, and labels immediately.',
      'settings.theme': 'Active Theme',
      'settings.themeDesc': 'Switch between 6 curated visual atmospheres.',
      'settings.animations': 'Background & Floating Animations',
      'settings.animationsDesc': 'Toggle ambient orbs and floating musical elements.',
      'settings.playback': 'Audio & Playback',
      'settings.defaultVolume': 'Default Volume',
      'settings.defaultVolumeDesc': 'Preferred volume level saved across sessions.',
      'settings.autoplay': 'Autoplay Next Track',
      'settings.autoplayDesc': 'Automatically continue to the next song when a track ends.',
      'settings.equalizer': 'Animated Equalizer Bars',
      'settings.equalizerDesc': 'Show live equalizer animation on the active track.',
      'settings.resetTitle': 'Reset Preferences',
      'settings.resetDesc': 'Restore default theme, language, volume, and playback settings.',
      'settings.resetBtn': 'Reset to Defaults',
      'shortcuts.title': 'Keyboard Shortcuts',
      'shortcuts.playPause': 'Play / Pause',
      'shortcuts.seek': 'Seek ±5s',
      'shortcuts.volume': 'Volume ±10%',
      'shortcuts.nextPrev': 'Next / Previous Track',
      'shortcuts.mute': 'Mute / Unmute',
      'shortcuts.shuffle': 'Toggle Shuffle',
      'shortcuts.repeat': 'Cycle Repeat Mode',
      'shortcuts.fullPlayer': 'Toggle Full Player',
      'toast.addedFav': 'Added to Favorites',
      'toast.removedFav': 'Removed from Favorites',
      'toast.playlistCreated': 'Playlist created',
      'toast.addedToPlaylist': 'Added to playlist',
      'toast.addedQueue': 'Added to queue',
      'toast.playNext': 'Playing next in queue',
      'toast.audioUnavailable': 'Audio file not found or cannot be played. Check the file path in assets/audio/.',
      'toast.resetDone': 'Preferences restored to defaults',
      'toast.themeChanged': 'Theme updated'
    },
    ta: {
      'brand.tagline': 'ஒவ்வொரு மொழி. ஒவ்வொரு உணர்வு. ஒரே தாளம்.',
      'brand.taglineShort': 'உங்கள் இசை உலகம்',
      'nav.home': 'முகப்பு',
      'nav.discover': 'கண்டறிய',
      'nav.library': 'நூலகம்',
      'nav.moods': 'மனநிலை',
      'nav.themes': 'தீம் ஸ்டுடியோ',
      'nav.settings': 'அமைப்புகள்',
      'sidebar.playlists': 'உங்கள் பட்டியல்கள்',
      'search.placeholder': 'பாடல், கலைஞர், ஆல்பம், மொழி, வகை தேடுக...',
      'player.nowPlaying': 'இப்போது ஒலிக்கிறது',
      'player.lyrics': 'பாடல் வரிகள்',
      'queue.title': 'அடுத்த வரிசை',
      'queue.clear': 'அழி',
      'discover.title': 'இசையைக் கண்டறியுங்கள்',
      'discover.subtitle': '13 மொழிகள், 12 வகைகள் மற்றும் புதிய வெளியீடுகள்.',
      'discover.languages': 'மொழி வாரியாக',
      'discover.genres': 'வகை வாரியாக',
      'discover.newReleases': 'புதிய வெளியீடுகள்',
      'discover.popularArtists': 'பிரபல கலைஞர்கள்',
      'discover.featuredAlbums': 'சிறப்பு ஆல்பங்கள்',
      'home.welcomeTitle': 'உங்கள் இசை உலகம் காத்திருக்கிறது',
      'home.featuredAlbum': 'சிறப்பு ஆல்பம்',
      'home.categories': 'வகைகள்',
      'home.trending': 'பிரபல பாடல்கள்',
      'home.recentlyPlayed': 'சமீபத்தில் கேட்டவை',
      'home.popularPlaylists': 'பிரபல பட்டியல்கள்',
      'home.dailyDiscovery': 'இன்றைய இசை',
      'greeting.morning': 'காலை வணக்கம்',
      'greeting.afternoon': 'மதிய வணக்கம்',
      'greeting.evening': 'மாலை வணக்கம்',
      'actions.playNow': 'இப்போது இயக்கு',
      'actions.playAll': 'அனைத்தும் இயக்கு',
      'actions.exploreMoods': 'மனநிலை தேடு',
      'actions.seeAll': 'அனைத்தும்',
      'actions.cancel': 'ரத்து',
      'actions.create': 'உருவாக்கு',
      'actions.add': 'சேர்',
      'actions.remove': 'நீக்கு',
      'actions.delete': 'அழி',
      'library.title': 'இசை நூலகம்',
      'library.createPlaylist': 'புதிய பட்டியல்',
      'library.tabs.all': 'அனைத்து பாடல்கள்',
      'library.tabs.albums': 'ஆல்பங்கள்',
      'library.tabs.artists': 'கலைஞர்கள்',
      'library.tabs.recent': 'சமீபத்தியவை',
      'library.tabs.favorites': 'விருப்பங்கள்',
      'library.tabs.playlists': 'பட்டியல்கள்',
      'library.tracksCount': 'பாடல்கள்',
      'moods.title': 'மனநிலை தேடல்',
      'themes.title': 'தீம் ஸ்டுடியோ',
      'settings.title': 'அமைப்புகள்',
      'toast.addedFav': 'விருப்பங்களில் சேர்க்கப்பட்டது',
      'toast.removedFav': 'விருப்பங்களில் இருந்து நீக்கப்பட்டது',
      'toast.playlistCreated': 'பட்டியல் உருவாக்கப்பட்டது',
      'toast.addedToPlaylist': 'பட்டியலில் சேர்க்கப்பட்டது',
      'toast.addedQueue': 'வரிசையில் சேர்க்கப்பட்டது',
      'toast.playNext': 'அடுத்து ஒலிக்கும்',
      'toast.resetDone': 'அமைப்புகள் மீட்டமைக்கப்பட்டன',
      'toast.themeChanged': 'தீம் மாற்றப்பட்டது'
    },
    hi: {
      'brand.tagline': 'हर भाषा। हर मूड। एक ताल।',
      'brand.taglineShort': 'आपकी संगीत दुनिया',
      'nav.home': 'होम',
      'nav.discover': 'खोजें',
      'nav.library': 'लाइब्रेरी',
      'nav.moods': 'मूड एक्सप्लोरर',
      'nav.themes': 'थीम स्टूडियो',
      'nav.settings': 'सेटिंग्स',
      'sidebar.playlists': 'आपकी प्लेलिस्ट',
      'search.placeholder': 'गाने, कलाकार, एल्बम, भाषा, शैली खोजें...',
      'player.nowPlaying': 'अभी चल रहा है',
      'player.lyrics': 'मूल गीत',
      'queue.title': 'अगली कतार',
      'queue.clear': 'साफ़ करें',
      'discover.title': 'संगीत खोजें',
      'discover.subtitle': '13 भाषाएँ, 12 शैलियाँ और नई रिलीज़।',
      'discover.languages': 'भाषा के अनुसार',
      'discover.genres': 'शैली के अनुसार',
      'discover.newReleases': 'नई रिलीज़',
      'discover.popularArtists': 'लोकप्रिय कलाकार',
      'discover.featuredAlbums': 'विशेष एल्बम',
      'home.welcomeTitle': 'आपकी संगीत दुनिया प्रतीक्षा कर रही है',
      'greeting.morning': 'सुप्रभात',
      'greeting.afternoon': 'नमस्कार',
      'greeting.evening': 'शुभ संध्या',
      'actions.playNow': 'अभी चलाएं',
      'actions.playAll': 'सभी चलाएं',
      'library.title': 'संगीत लाइब्रेरी',
      'library.createPlaylist': 'प्लेलिस्ट बनाएं',
      'moods.title': 'मूड एक्सप्लोरर',
      'themes.title': 'थीम स्टूडियो',
      'settings.title': 'सेटिंग्स'
    },
    te: {
      'nav.home': 'హోమ్',
      'nav.discover': 'కనుగొనండి',
      'nav.library': 'లైబ్రరీ',
      'nav.moods': 'మూడ్ ఎక్స్‌ప్లోరర్',
      'nav.themes': 'థీమ్ స్టూడియో',
      'nav.settings': 'సెట్టింగ్స్',
      'greeting.morning': 'శుభోదయం',
      'greeting.afternoon': 'శుభ మధ్యాహ్నం',
      'greeting.evening': 'శుభ సాయంత్రం'
    },
    ml: {
      'nav.home': 'ഹോം',
      'nav.discover': 'കണ്ടെത്തുക',
      'nav.library': 'ലൈബ്രറി',
      'nav.moods': 'മൂഡ് എക്സ്പ്ലോറർ',
      'nav.themes': 'തീം സ്റ്റുഡിയോ',
      'nav.settings': 'ക്രമീകരണങ്ങൾ',
      'greeting.morning': 'സുപ്രഭാതം',
      'greeting.afternoon': 'ശുഭ മധ്യാഹ്നം',
      'greeting.evening': 'ശുഭ സായാഹ്നം'
    },
    kn: {
      'nav.home': 'ಮುಖಪುಟ',
      'nav.discover': 'ಅನ್ವೇಷಿಸಿ',
      'nav.library': 'ಗ್ರಂಥಾಲಯ',
      'nav.moods': 'ಮೂಡ್ ಅನ್ವೇಷಕ',
      'nav.themes': 'ಥೀಮ್ ಸ್ಟುಡಿಯೋ',
      'nav.settings': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
      'greeting.morning': 'ಶುಭೋದಯ',
      'greeting.afternoon': 'ಶುಭ ಮಧ್ಯಾಹ್ನ',
      'greeting.evening': 'ಶುಭ ಸಂಜೆ'
    },
    es: {
      'nav.home': 'Inicio',
      'nav.discover': 'Descubrir',
      'nav.library': 'Biblioteca',
      'nav.moods': 'Estados de Ánimo',
      'nav.themes': 'Estudio de Temas',
      'nav.settings': 'Ajustes',
      'greeting.morning': 'Buenos Días',
      'greeting.afternoon': 'Buenas Tardes',
      'greeting.evening': 'Buenas Noches'
    },
    fr: {
      'nav.home': 'Accueil',
      'nav.discover': 'Découvrir',
      'nav.library': 'Bibliothèque',
      'nav.moods': 'Humeurs',
      'nav.themes': 'Studio Thèmes',
      'nav.settings': 'Paramètres',
      'greeting.morning': 'Bonjour',
      'greeting.afternoon': 'Bon Après-midi',
      'greeting.evening': 'Bonsoir'
    },
    de: {
      'nav.home': 'Startseite',
      'nav.discover': 'Entdecken',
      'nav.library': 'Mediathek',
      'nav.moods': 'Stimmungen',
      'nav.themes': 'Design-Studio',
      'nav.settings': 'Einstellungen',
      'greeting.morning': 'Guten Morgen',
      'greeting.afternoon': 'Guten Tag',
      'greeting.evening': 'Guten Abend'
    },
    ja: {
      'nav.home': 'ホーム',
      'nav.discover': '見つける',
      'nav.library': 'ライブラリ',
      'nav.moods': 'ムード探索',
      'nav.themes': 'テーマスタジオ',
      'nav.settings': '設定',
      'greeting.morning': 'おはようございます',
      'greeting.afternoon': 'こんにちは',
      'greeting.evening': 'こんばんは'
    }
  };

  const FEATURED_PLAYLISTS = [
    { id: 'pl-global', name: 'Global Sunrise', trackIds: ['trk-en-1', 'trk-es-1', 'trk-ko-1', 'trk-ja-1'] },
    { id: 'pl-indian', name: 'Soul of India', trackIds: ['trk-ta-1', 'trk-hi-1', 'trk-te-1', 'trk-ml-1', 'trk-kn-1', 'trk-bn-1', 'trk-pa-1'] },
    { id: 'pl-midnight', name: 'Midnight Melodies', trackIds: ['trk-ta-2', 'trk-fr-1', 'trk-de-1', 'trk-hi-2'] }
  ];

  /* ---------- Application State ---------- */
  const state = {
    currentView: 'home',
    libraryTab: 'all',
    selectedMood: 'Happy',
    discoverFilter: null, // { type: 'language'|'genre', value: string }
    searchQuery: '',
    categoryFilter: 'all',
    sortBy: 'default',
    currentTrackId: TRACKS[0].id,
    queue: TRACKS.map(t => t.id),
    isPlaying: false,
    isShuffle: false,
    repeatMode: 'off', // 'off' | 'all' | 'one'
    isMuted: false,
    volume: DEFAULT_SETTINGS.volume,
    autoplay: DEFAULT_SETTINGS.autoplay,
    animations: DEFAULT_SETTINGS.animations,
    equalizer: DEFAULT_SETTINGS.equalizer,
    theme: DEFAULT_SETTINGS.theme,
    lang: DEFAULT_SETTINGS.lang,
    favorites: [],
    recent: [],
    playlists: [],
    pendingAddTrackId: null
  };

  const audioBlobCache = new Map();
  const artworkCache = new Map();
  const audioEl = document.getElementById('audio-player');

  /* ---------- Storage ---------- */
  function loadStorage() {
    try {
      state.theme = localStorage.getItem(STORAGE_KEYS.THEME) || DEFAULT_SETTINGS.theme;
      state.lang = localStorage.getItem(STORAGE_KEYS.LANG) || DEFAULT_SETTINGS.lang;
      const vol = localStorage.getItem(STORAGE_KEYS.VOLUME);
      state.volume = vol !== null ? Number(vol) : DEFAULT_SETTINGS.volume;
      const auto = localStorage.getItem(STORAGE_KEYS.AUTOPLAY);
      state.autoplay = auto !== null ? auto === 'true' : DEFAULT_SETTINGS.autoplay;
      const anim = localStorage.getItem(STORAGE_KEYS.ANIMATIONS);
      state.animations = anim !== null ? anim === 'true' : DEFAULT_SETTINGS.animations;
      const eq = localStorage.getItem(STORAGE_KEYS.EQUALIZER);
      state.equalizer = eq !== null ? eq === 'true' : DEFAULT_SETTINGS.equalizer;

      state.favorites = JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVORITES) || '[]');
      state.recent = JSON.parse(localStorage.getItem(STORAGE_KEYS.RECENT) || '[]');
      state.playlists = JSON.parse(localStorage.getItem(STORAGE_KEYS.PLAYLISTS) || '[]');
    } catch { /* ignore */ }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    } catch { /* ignore */ }
  }

  /* ---------- Translation ---------- */
  function t(key) {
    const dict = I18N[state.lang] || I18N.en;
    return dict[key] || I18N.en[key] || key;
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    updateGreeting();
    renderAllDynamicSections();
  }

  function updateGreeting() {
    const hour = new Date().getHours();
    const key = hour < 12 ? 'greeting.morning' : hour < 18 ? 'greeting.afternoon' : 'greeting.evening';
    const el = document.getElementById('welcome-greeting');
    if (el) el.textContent = t(key);
  }

  /* ---------- Artwork & Fallback SVG ---------- */
  function getFallbackArtwork(track) {
    const id = track ? track.id : 'default';
    if (artworkCache.has(id)) return artworkCache.get(id);
    const [c1, c2, c3] = (track && track.colors) || ['#4f46e5', '#06b6d4', '#a855f7'];
    const initial = ((track && track.title) || 'S').charAt(0).toUpperCase();
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <defs>
          <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="55%" stop-color="${c2}"/>
            <stop offset="100%" stop-color="${c3}"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#g)"/>
        <circle cx="310" cy="90" r="110" fill="rgba(255,255,255,0.12)"/>
        <circle cx="95" cy="310" r="130" fill="rgba(0,0,0,0.16)"/>
        <circle cx="200" cy="200" r="96" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
        <circle cx="200" cy="200" r="64" fill="rgba(255,255,255,0.14)"/>
        <text x="200" y="220" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="68" fill="rgba(255,255,255,0.92)">${escapeXml(initial)}</text>
      </svg>`;
    const url = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
    artworkCache.set(id, url);
    return url;
  }

  function getArtwork(track) {
    if (!track) return getFallbackArtwork(null);
    if (track.artwork) return track.artwork;
    return getFallbackArtwork(track);
  }

  function escapeXml(str) {
    return String(str).replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
  }

  /* ---------- Audio URL Resolver (Real Recordings Only, No Synthetic Audio) ---------- */
  function getTrackAudioUrl(track) {
    if (!track || !track.audioUrl) return '';
    return track.audioUrl;
  }

  /* ---------- Utilities ---------- */
  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  function showToast(msg) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 2600);
  }

  function getTrackById(id) {
    return TRACKS.find(t => t.id === id) || TRACKS[0];
  }

  /* ---------- Theme & Preferences ---------- */
  function applyTheme(themeId, notify = false) {
    state.theme = themeId;
    document.documentElement.setAttribute('data-theme', themeId);
    saveStorage(STORAGE_KEYS.THEME, themeId);

    const settingsSelect = document.getElementById('settings-theme-select');
    if (settingsSelect) settingsSelect.value = themeId;

    renderThemeStudio();
    if (notify) showToast(t('toast.themeChanged'));
  }

  function applyPreferencesUI() {
    document.body.classList.toggle('no-animations', !state.animations);
    document.body.classList.toggle('no-eq', !state.equalizer);

    document.getElementById('setting-animations').checked = state.animations;
    document.getElementById('setting-autoplay').checked = state.autoplay;
    document.getElementById('setting-equalizer').checked = state.equalizer;
    document.getElementById('setting-volume').value = state.volume;
    document.getElementById('setting-volume-val').textContent = `${state.volume}%`;

    document.getElementById('language-select').value = state.lang;
    document.getElementById('settings-language-select').value = state.lang;

    setVolume(state.volume);
  }

  /* ---------- Media Session API (Background Playback) ---------- */
  function updateMediaSession(track) {
    if (!('mediaSession' in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title,
      artist: track.artist,
      album: `${track.album} · ${track.language}`,
      artwork: [{ src: getArtwork(track), sizes: '400x400', type: 'image/svg+xml' }]
    });
    navigator.mediaSession.setActionHandler('play', playAudio);
    navigator.mediaSession.setActionHandler('pause', pauseAudio);
    navigator.mediaSession.setActionHandler('previoustrack', playPrev);
    navigator.mediaSession.setActionHandler('nexttrack', playNext);
    navigator.mediaSession.setActionHandler('seekto', details => {
      if (details.seekTime !== undefined && audioEl.duration) {
        audioEl.currentTime = details.seekTime;
      }
    });
  }

  /* ---------- Playback & Queue Engine ---------- */
  function loadTrack(trackId, autoPlay = true) {
    const track = getTrackById(trackId);
    if (!track) return;
    state.currentTrackId = track.id;

    const srcUrl = getTrackAudioUrl(track);
    if (srcUrl) {
      audioEl.src = srcUrl;
    } else {
      audioEl.removeAttribute('src');
      audioEl.load();
    }
    audioEl.currentTime = 0;

    const art = getArtwork(track);
    const miniArt = document.getElementById('mini-art');
    miniArt.dataset.trackId = track.id;
    miniArt.src = art;
    document.getElementById('mini-title').textContent = track.title;
    document.getElementById('mini-artist').textContent = `${track.artist} · ${track.language}`;

    const fullArt = document.getElementById('full-art');
    fullArt.dataset.trackId = track.id;
    fullArt.src = art;
    document.getElementById('full-title').textContent = track.title;
    document.getElementById('full-artist').textContent = track.artist;
    document.getElementById('full-album-name').textContent = `${track.album} · ${track.genre}`;

    renderLyrics(track);
    updateFavoriteButtons();
    recordRecentlyPlayed(track.id);
    highlightActiveTrackUI();
    renderQueueDrawer();
    updateMediaSession(track);

    if (autoPlay && srcUrl) playAudio();
    else {
      updatePlayStateUI(false);
      if (autoPlay && !srcUrl) showToast(t('toast.audioUnavailable'));
    }
  }

  function playAudio() {
    if (!audioEl.src) {
      loadTrack(state.currentTrackId, true);
      return;
    }
    const playPromise = audioEl.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => updatePlayStateUI(true))
        .catch(() => {
          updatePlayStateUI(false);
          if (audioEl.error) {
            showToast(t('toast.audioUnavailable'));
          }
        });
    }
  }

  function pauseAudio() {
    audioEl.pause();
    updatePlayStateUI(false);
  }

  function togglePlayPause() {
    if (state.isPlaying) pauseAudio();
    else playAudio();
  }

  function updatePlayStateUI(playing) {
    state.isPlaying = playing;
    document.body.classList.toggle('is-playing', playing);
    if ('mediaSession' in navigator) {
      navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
    }
  }

  function playNext() {
    const list = state.queue.length ? state.queue : TRACKS.map(t => t.id);
    if (state.isShuffle && list.length > 1) {
      let nextId;
      do { nextId = list[Math.floor(Math.random() * list.length)]; }
      while (nextId === state.currentTrackId);
      loadTrack(nextId, true);
      return;
    }
    const idx = list.indexOf(state.currentTrackId);
    const nextIdx = (idx + 1) % list.length;
    loadTrack(list[nextIdx], true);
  }

  function playPrev() {
    if (audioEl.currentTime > 3) {
      audioEl.currentTime = 0;
      return;
    }
    const list = state.queue.length ? state.queue : TRACKS.map(t => t.id);
    const idx = list.indexOf(state.currentTrackId);
    const prevIdx = (idx - 1 + list.length) % list.length;
    loadTrack(list[prevIdx], true);
  }

  function playNextInQueue(trackId) {
    const curIdx = state.queue.indexOf(state.currentTrackId);
    state.queue = state.queue.filter(id => id !== trackId);
    const insertAt = curIdx >= 0 ? curIdx + 1 : 0;
    state.queue.splice(insertAt, 0, trackId);
    renderQueueDrawer();
    showToast(t('toast.playNext'));
  }

  function addToQueue(trackId) {
    if (!state.queue.includes(trackId)) {
      state.queue.push(trackId);
    }
    renderQueueDrawer();
    showToast(t('toast.addedQueue'));
  }

  function removeFromQueue(idx) {
    state.queue.splice(idx, 1);
    renderQueueDrawer();
  }

  function clearQueue() {
    state.queue = [state.currentTrackId];
    renderQueueDrawer();
  }

  function toggleShuffle() {
    state.isShuffle = !state.isShuffle;
    document.getElementById('mini-shuffle-btn').classList.toggle('active-state', state.isShuffle);
    document.getElementById('full-shuffle-btn').classList.toggle('active-state', state.isShuffle);
  }

  function cycleRepeat() {
    const modes = ['off', 'all', 'one'];
    const next = modes[(modes.indexOf(state.repeatMode) + 1) % modes.length];
    state.repeatMode = next;
    ['mini-repeat-btn', 'full-repeat-btn'].forEach(id => {
      const btn = document.getElementById(id);
      btn.classList.toggle('active-state', next !== 'off');
      const badge = btn.querySelector('.repeat-one-badge');
      if (badge) badge.hidden = next !== 'one';
    });
  }

  function setVolume(val) {
    const clamped = Math.max(0, Math.min(100, Number(val)));
    state.volume = clamped;
    audioEl.volume = state.isMuted ? 0 : clamped / 100;
    document.getElementById('mini-volume-slider').value = clamped;
    document.getElementById('full-volume-slider').value = clamped;
    document.getElementById('setting-volume').value = clamped;
    document.getElementById('setting-volume-val').textContent = `${clamped}%`;
    saveStorage(STORAGE_KEYS.VOLUME, String(clamped));
  }

  function toggleMute() {
    state.isMuted = !state.isMuted;
    audioEl.muted = state.isMuted;
    document.body.classList.toggle('is-muted', state.isMuted);
  }

  function recordRecentlyPlayed(trackId) {
    state.recent = [trackId, ...state.recent.filter(id => id !== trackId)].slice(0, 12);
    saveStorage(STORAGE_KEYS.RECENT, state.recent);
    renderHomeRecent();
  }

  /* ---------- Favorites & Playlists ---------- */
  function isFavorite(trackId) {
    return state.favorites.includes(trackId);
  }

  function toggleFavorite(trackId) {
    if (isFavorite(trackId)) {
      state.favorites = state.favorites.filter(id => id !== trackId);
      showToast(t('toast.removedFav'));
    } else {
      state.favorites = [trackId, ...state.favorites];
      showToast(t('toast.addedFav'));
    }
    saveStorage(STORAGE_KEYS.FAVORITES, state.favorites);
    updateFavoriteButtons();
    renderLibrary();
  }

  function updateFavoriteButtons() {
    const active = isFavorite(state.currentTrackId);
    document.getElementById('mini-fav-btn').classList.toggle('fav-active', active);
    document.getElementById('full-fav-btn').classList.toggle('fav-active', active);
  }

  function createPlaylist(name) {
    const clean = name.trim();
    if (!clean) return;
    state.playlists.push({ id: 'pl-' + Date.now(), name: clean, trackIds: [] });
    saveStorage(STORAGE_KEYS.PLAYLISTS, state.playlists);
    renderSidebarPlaylists();
    if (state.currentView === 'library') renderLibrary();
    showToast(t('toast.playlistCreated'));
  }

  function addTrackToPlaylist(playlistId, trackId) {
    const pl = state.playlists.find(p => p.id === playlistId);
    if (!pl) return;
    if (!pl.trackIds.includes(trackId)) {
      pl.trackIds.push(trackId);
      saveStorage(STORAGE_KEYS.PLAYLISTS, state.playlists);
      renderSidebarPlaylists();
      if (state.currentView === 'library') renderLibrary();
      showToast(t('toast.addedToPlaylist'));
    }
  }

  function removeTrackFromPlaylist(playlistId, trackId) {
    const pl = state.playlists.find(p => p.id === playlistId);
    if (!pl) return;
    pl.trackIds = pl.trackIds.filter(id => id !== trackId);
    saveStorage(STORAGE_KEYS.PLAYLISTS, state.playlists);
    renderSidebarPlaylists();
    renderLibrary();
  }

  function deletePlaylist(playlistId) {
    state.playlists = state.playlists.filter(p => p.id !== playlistId);
    saveStorage(STORAGE_KEYS.PLAYLISTS, state.playlists);
    renderSidebarPlaylists();
    renderLibrary();
  }

  /* ---------- Rendering Functions ---------- */
  function createTrackCardHTML(track) {
    const isActive = track.id === state.currentTrackId;
    return `
      <article class="music-card ${isActive ? 'is-active' : ''}" data-play-track="${track.id}">
        <div class="card-art-wrap">
          <img src="${getArtwork(track)}" alt="${escapeXml(track.title)}" loading="lazy" />
          <button class="card-play-fab" type="button" aria-label="Play ${escapeXml(track.title)}">
            <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
          </button>
        </div>
        <div class="card-title">${escapeXml(track.title)}</div>
        <div class="card-subtitle">${escapeXml(track.artist)}</div>
        <div class="card-meta-row">
          <span>${escapeXml(track.language)} · ${escapeXml(track.genre)}</span>
          <span>${formatTime(track.duration)}</span>
        </div>
      </article>
    `;
  }

  function createTrackRowHTML(track, index, extraRemovePlaylistId = null) {
    const isActive = track.id === state.currentTrackId;
    const fav = isFavorite(track.id);
    return `
      <div class="track-row ${isActive ? 'is-active' : ''}" data-play-track="${track.id}">
        <div class="track-index">
          ${isActive
            ? '<span class="track-eq" aria-hidden="true"><span></span><span></span><span></span></span>'
            : index + 1}
        </div>
        <img class="track-thumb" src="${getArtwork(track)}" alt="${escapeXml(track.title)}" loading="lazy" />
        <div class="track-info-col">
          <div class="track-title-row">
            <span class="track-title">${escapeXml(track.title)}</span>
          </div>
          <div class="track-artist">${escapeXml(track.artist)} · ${escapeXml(track.album)}</div>
        </div>
        <span class="track-cat-pill">${escapeXml(track.language)} · ${escapeXml(track.genre)}</span>
        <div class="track-actions">
          <button class="icon-btn small" data-play-next="${track.id}" type="button" title="${t('queue.playNext')}" aria-label="Play Next">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>
          </button>
          <button class="icon-btn small" data-add-queue="${track.id}" type="button" title="${t('queue.addToQueue')}" aria-label="Add to Queue">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><path d="M16 18h6M19 15v6"/></svg>
          </button>
          <button class="icon-btn small ${fav ? 'fav-active' : ''}" data-fav-track="${track.id}" type="button" aria-label="Favorite">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          <button class="icon-btn small" data-open-add-playlist="${track.id}" type="button" title="${t('library.addToPlaylist')}" aria-label="Add to Playlist">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
          </button>
          ${extraRemovePlaylistId ? `
            <button class="icon-btn small" data-remove-from-playlist="${extraRemovePlaylistId}:${track.id}" type="button" title="${t('actions.remove')}" aria-label="Remove">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          ` : ''}
        </div>
        <div class="track-duration">${formatTime(track.duration)}</div>
      </div>
    `;
  }

  function renderHome() {
    document.getElementById('home-categories-grid').innerHTML = CATEGORIES.map(cat => `
      <button class="category-chip" data-jump-category="${escapeXml(cat)}" type="button">${escapeXml(cat)}</button>
    `).join('');

    if (!TRACKS.length) {
      document.getElementById('featured-title').textContent = 'No Verified Tracks Loaded';
      document.getElementById('featured-artist').textContent = 'Add verified recordings to catalogue.js';
      document.getElementById('home-trending-grid').innerHTML = `<div class="empty-state">${t('library.emptySearch')}</div>`;
      document.getElementById('home-recent-grid').innerHTML = '';
      document.getElementById('home-playlists-grid').innerHTML = '';
      document.getElementById('home-discovery-card').innerHTML = `<div class="empty-state" style="width:100%;">${t('library.emptySearch')}</div>`;
      return;
    }

    const featured = TRACKS[0];
    document.getElementById('featured-art').src = getArtwork(featured);
    document.getElementById('featured-title').textContent = featured.title;
    document.getElementById('featured-artist').textContent = `${featured.artist} · ${featured.language}`;

    const trending = TRACKS.filter(tr => tr.isTrending).slice(0, 6);
    document.getElementById('home-trending-grid').innerHTML = trending.map(createTrackCardHTML).join('');

    renderHomeRecent();

    document.getElementById('home-playlists-grid').innerHTML = FEATURED_PLAYLISTS.map(pl => {
      const validIds = pl.trackIds.filter(id => TRACKS.some(x => x.id === id));
      if (!validIds.length) return '';
      const firstTrack = getTrackById(validIds[0]);
      return `
        <div class="playlist-card glass-card" data-play-queue="${validIds.join(',')}">
          <img src="${getArtwork(firstTrack)}" alt="${escapeXml(pl.name)}" />
          <div>
            <div class="card-title">${escapeXml(pl.name)}</div>
            <div class="card-subtitle">${validIds.length} ${t('library.tracksCount')}</div>
          </div>
        </div>
      `;
    }).join('');

    const dayIdx = new Date().getDate() % TRACKS.length;
    const discTrack = TRACKS[dayIdx];
    document.getElementById('home-discovery-card').innerHTML = `
      <img src="${getArtwork(discTrack)}" alt="${escapeXml(discTrack.title)}" />
      <div>
        <span class="badge accent-badge">${escapeXml(discTrack.language)} · ${escapeXml(discTrack.genre)}</span>
        <h4 style="margin: 8px 0 4px; font-size: 1.15rem;">${escapeXml(discTrack.title)}</h4>
        <p style="color: var(--text-muted); font-size: 0.88rem; margin-bottom: 12px;">${escapeXml(discTrack.artist)}</p>
        <button class="pill-btn primary" data-play-track="${discTrack.id}" type="button">${t('actions.playNow')}</button>
      </div>
    `;
  }

  function renderHomeRecent() {
    const recentGrid = document.getElementById('home-recent-grid');
    const recentTracks = state.recent.map(id => TRACKS.find(x => x.id === id)).filter(Boolean);
    const display = recentTracks.length ? recentTracks.slice(0, 4) : TRACKS.slice(6, 10);
    recentGrid.innerHTML = display.map(createTrackCardHTML).join('');
  }

  function renderDiscover() {
    // Languages
    const langGrid = document.getElementById('discover-languages-grid');
    langGrid.innerHTML = MUSIC_LANGUAGES.map(lang => {
      const active = state.discoverFilter?.type === 'language' && state.discoverFilter?.value === lang;
      return `<button class="category-chip ${active ? 'active' : ''}" data-discover-filter="language:${escapeXml(lang)}" type="button">${escapeXml(lang)}</button>`;
    }).join('');

    // Genres
    const genreGrid = document.getElementById('discover-genres-grid');
    genreGrid.innerHTML = CATEGORIES.map(g => {
      const active = state.discoverFilter?.type === 'genre' && state.discoverFilter?.value === g;
      return `<button class="category-chip ${active ? 'active' : ''}" data-discover-filter="genre:${escapeXml(g)}" type="button">${escapeXml(g)}</button>`;
    }).join('');

    // Filtered results
    const resultsBox = document.getElementById('discover-filter-results');
    if (state.discoverFilter) {
      const { type, value } = state.discoverFilter;
      const filtered = TRACKS.filter(tr => type === 'language' ? tr.language === value : tr.genre === value);
      resultsBox.hidden = false;
      document.getElementById('discover-filter-title').textContent = `${value} (${filtered.length} ${t('library.tracksCount')})`;
      document.getElementById('discover-filtered-list').innerHTML = filtered.length
        ? filtered.map((tr, i) => createTrackRowHTML(tr, i)).join('')
        : `<div class="empty-state">${t('library.emptySearch')}</div>`;
    } else {
      resultsBox.hidden = true;
    }

    // New Releases
    const newRel = TRACKS.filter(tr => tr.isNewRelease);
    document.getElementById('discover-new-grid').innerHTML = newRel.map(createTrackCardHTML).join('');

    // Popular Artists
    const artists = [...new Map(TRACKS.map(tr => [tr.artist, tr])).values()].slice(0, 6);
    document.getElementById('discover-artists-grid').innerHTML = artists.map(tr => `
      <article class="music-card" data-play-track="${tr.id}">
        <div class="card-art-wrap" style="border-radius: 50%;">
          <img src="${getArtwork(tr)}" alt="${escapeXml(tr.artist)}" loading="lazy" />
          <button class="card-play-fab" type="button" aria-label="Play"><svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg></button>
        </div>
        <div class="card-title" style="text-align:center;">${escapeXml(tr.artist)}</div>
        <div class="card-subtitle" style="text-align:center;">${escapeXml(tr.language)}</div>
      </article>
    `).join('');

    // Featured Albums
    const albums = [...new Map(TRACKS.map(tr => [tr.album, tr])).values()].slice(0, 6);
    document.getElementById('discover-albums-grid').innerHTML = albums.map(createTrackCardHTML).join('');
  }

  function renderLibrary() {
    const catSelect = document.getElementById('library-category-filter');
    const currentCat = catSelect.value || state.categoryFilter;
    catSelect.innerHTML = `<option value="all">${t('library.allCategories')}</option>` +
      CATEGORIES.map(c => `<option value="${escapeXml(c)}">${escapeXml(c)}</option>`).join('');
    catSelect.value = currentCat;

    const container = document.getElementById('library-content');
    const controls = document.getElementById('library-controls');
    const countLabel = document.getElementById('library-count-label');

    const showFilterBar = ['all', 'recent', 'favorites'].includes(state.libraryTab);
    controls.style.display = showFilterBar ? 'flex' : 'none';

    if (state.libraryTab === 'albums') {
      const albums = [...new Map(TRACKS.map(tr => [tr.album, tr])).values()];
      container.innerHTML = `<div class="cards-grid">${albums.map(createTrackCardHTML).join('')}</div>`;
      return;
    }

    if (state.libraryTab === 'artists') {
      const artists = [...new Map(TRACKS.map(tr => [tr.artist, tr])).values()];
      container.innerHTML = `<div class="cards-grid">${artists.map(tr => `
        <article class="music-card" data-play-track="${tr.id}">
          <div class="card-art-wrap" style="border-radius: 50%;">
            <img src="${getArtwork(tr)}" alt="${escapeXml(tr.artist)}" />
            <button class="card-play-fab" type="button" aria-label="Play"><svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg></button>
          </div>
          <div class="card-title" style="text-align:center;">${escapeXml(tr.artist)}</div>
          <div class="card-subtitle" style="text-align:center;">${escapeXml(tr.language)} · ${escapeXml(tr.genre)}</div>
        </article>
      `).join('')}</div>`;
      return;
    }

    if (state.libraryTab === 'playlists') {
      if (!state.playlists.length) {
        container.innerHTML = `<div class="empty-state">${t('library.emptyPlaylists')}</div>`;
        return;
      }
      container.innerHTML = state.playlists.map(pl => {
        const tracks = pl.trackIds.map(id => TRACKS.find(x => x.id === id)).filter(Boolean);
        return `
          <div class="glass-card" style="padding: 18px; margin-bottom: 16px;">
            <div class="section-header">
              <div>
                <h3>${escapeXml(pl.name)}</h3>
                <span style="color: var(--text-muted); font-size: 0.84rem;">${tracks.length} ${t('library.tracksCount')}</span>
              </div>
              <div style="display:flex; gap:8px;">
                ${tracks.length ? `<button class="pill-btn primary" data-play-queue="${pl.trackIds.join(',')}" type="button">${t('actions.playAll')}</button>` : ''}
                <button class="pill-btn danger-soft" data-delete-playlist="${pl.id}" type="button">${t('actions.delete')}</button>
              </div>
            </div>
            <div class="track-list">
              ${tracks.length ? tracks.map((tr, i) => createTrackRowHTML(tr, i, pl.id)).join('') : `<div class="empty-state">${t('library.emptySearch')}</div>`}
            </div>
          </div>
        `;
      }).join('');
      return;
    }

    let list = [...TRACKS];
    if (state.libraryTab === 'recent') {
      list = state.recent.map(id => TRACKS.find(x => x.id === id)).filter(Boolean);
      if (!list.length) {
        countLabel.textContent = `0 ${t('library.tracksCount')}`;
        container.innerHTML = `<div class="empty-state">${t('library.emptyRecent')}</div>`;
        return;
      }
    } else if (state.libraryTab === 'favorites') {
      list = state.favorites.map(id => TRACKS.find(x => x.id === id)).filter(Boolean);
      if (!list.length) {
        countLabel.textContent = `0 ${t('library.tracksCount')}`;
        container.innerHTML = `<div class="empty-state">${t('library.emptyFav')}</div>`;
        return;
      }
    }

    // Powerful Search: title, artist, album, language, genre, mood
    const q = state.searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(tr =>
        tr.title.toLowerCase().includes(q) ||
        tr.artist.toLowerCase().includes(q) ||
        tr.album.toLowerCase().includes(q) ||
        tr.language.toLowerCase().includes(q) ||
        tr.genre.toLowerCase().includes(q) ||
        tr.moods.some(m => m.toLowerCase().includes(q))
      );
    }
    if (state.categoryFilter !== 'all') {
      list = list.filter(tr => tr.genre === state.categoryFilter);
    }

    if (state.sortBy === 'title-asc') list.sort((a, b) => a.title.localeCompare(b.title));
    else if (state.sortBy === 'title-desc') list.sort((a, b) => b.title.localeCompare(a.title));
    else if (state.sortBy === 'artist-asc') list.sort((a, b) => a.artist.localeCompare(b.artist));

    countLabel.textContent = `${list.length} ${t('library.tracksCount')}`;
    container.innerHTML = list.length
      ? `<div class="track-list">${list.map((tr, i) => createTrackRowHTML(tr, i)).join('')}</div>`
      : `<div class="empty-state">${t('library.emptySearch')}</div>`;
  }

  function renderMoods() {
    const grid = document.getElementById('moods-grid');
    grid.innerHTML = MOODS.map(m => {
      const count = TRACKS.filter(tr => tr.moods.includes(m.id)).length;
      return `
        <div class="mood-card ${state.selectedMood === m.id ? 'active' : ''}" data-select-mood="${m.id}" style="background: ${m.gradient};">
          <div class="mood-emoji">${m.emoji}</div>
          <div>
            <div class="mood-name">${m.id}</div>
            <div class="mood-count">${count} ${t('library.tracksCount')}</div>
          </div>
        </div>
      `;
    }).join('');

    const matching = TRACKS.filter(tr => tr.moods.includes(state.selectedMood));
    document.getElementById('selected-mood-title').textContent = state.selectedMood;
    document.getElementById('mood-tracks-list').innerHTML =
      matching.map((tr, i) => createTrackRowHTML(tr, i)).join('');
  }

  function renderThemeStudio() {
    const grid = document.getElementById('themes-grid');
    grid.innerHTML = THEMES.map(th => {
      const isActive = state.theme === th.id;
      return `
        <article class="theme-card glass-card ${isActive ? 'active' : ''}" data-select-theme="${th.id}">
          <div class="theme-preview-box" style="background: ${th.bg};">
            <div class="theme-preview-swatches">
              ${th.swatches.map(c => `<span class="theme-swatch" style="background:${c};"></span>`).join('')}
            </div>
            <div class="theme-preview-mini-ui">
              <span class="theme-preview-dot" style="background:${th.swatches[1]};"></span>
              <span class="theme-preview-dot" style="background:${th.swatches[2]};"></span>
            </div>
          </div>
          <div class="theme-card-footer">
            <div>
              <div class="theme-card-title">${t(th.nameKey)}</div>
              <div class="theme-card-desc">${t(th.descKey)}</div>
            </div>
            ${isActive ? `<span class="badge accent-badge">${t('themes.active')}</span>` : ''}
          </div>
        </article>
      `;
    }).join('');

    const select = document.getElementById('settings-theme-select');
    if (select) {
      select.innerHTML = THEMES.map(th => `<option value="${th.id}">${t(th.nameKey)}</option>`).join('');
      select.value = state.theme;
    }
  }

  function renderSidebarPlaylists() {
    const list = document.getElementById('sidebar-playlists-list');
    if (!state.playlists.length) {
      list.innerHTML = `<div style="font-size:0.8rem; color:var(--text-muted); padding: 6px;">${t('library.createPlaylist')}</div>`;
      return;
    }
    list.innerHTML = state.playlists.map(pl => `
      <button class="sidebar-playlist-item" data-open-playlist-tab="playlists" type="button">
        <span>${escapeXml(pl.name)}</span>
        <span class="sidebar-playlist-count">${pl.trackIds.length}</span>
      </button>
    `).join('');
  }

  function renderQueueDrawer() {
    const list = document.getElementById('queue-list');
    const validQueue = state.queue.filter(id => TRACKS.some(x => x.id === id));
    if (!validQueue.length) {
      list.innerHTML = `<div class="empty-state" style="padding:18px;">${t('queue.empty')}</div>`;
      return;
    }
    list.innerHTML = validQueue.map((id, idx) => {
      const tr = getTrackById(id);
      if (!tr) return '';
      const isActive = tr.id === state.currentTrackId;
      return `
        <div class="queue-item ${isActive ? 'is-active' : ''}" data-play-track="${tr.id}">
          <img src="${getArtwork(tr)}" alt="${escapeXml(tr.title)}" />
          <div class="queue-item-meta">
            <div class="queue-item-title">${escapeXml(tr.title)}</div>
            <div class="queue-item-sub">${escapeXml(tr.artist)} · ${escapeXml(tr.language)}</div>
          </div>
          <button class="icon-btn small" data-remove-queue="${idx}" type="button" aria-label="Remove from Queue">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
      `;
    }).join('');
  }

  function renderLyrics(track) {
    const body = document.getElementById('full-lyrics-body');
    if (!track.lyrics || !track.lyrics.length) {
      body.innerHTML = `<p class="lyric-line active-lyric">♪ Instrumental Track — Relax and enjoy the melody.</p>`;
      return;
    }
    body.innerHTML = track.lyrics.map((line, i) =>
      `<p class="lyric-line ${i === 0 ? 'active-lyric' : ''}" data-lyric-idx="${i}">${escapeXml(line)}</p>`
    ).join('');
  }

  function updateActiveLyric(currentTime, duration) {
    const lines = document.querySelectorAll('#full-lyrics-body .lyric-line');
    if (!lines.length || !duration) return;
    const idx = Math.min(lines.length - 1, Math.floor((currentTime / duration) * lines.length));
    lines.forEach((el, i) => el.classList.toggle('active-lyric', i === idx));
  }

  function highlightActiveTrackUI() {
    document.querySelectorAll('[data-play-track]').forEach(el => {
      el.classList.toggle('is-active', el.dataset.playTrack === state.currentTrackId);
    });
  }

  function renderAllDynamicSections() {
    renderHome();
    renderDiscover();
    renderLibrary();
    renderMoods();
    renderThemeStudio();
    renderSidebarPlaylists();
    renderQueueDrawer();
  }

  /* ---------- Navigation & Overlays ---------- */
  function switchView(viewId) {
    state.currentView = viewId;
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${viewId}`));
    document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewId);
    });
    closeMobileSidebar();
    document.getElementById('views-container').scrollTop = 0;
  }

  function openMobileSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebar-backdrop').hidden = false;
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-backdrop').hidden = true;
  }

  function toggleFullPlayer(forceOpen = null) {
    const fp = document.getElementById('full-player');
    const open = forceOpen !== null ? forceOpen : !fp.classList.contains('open');
    fp.classList.toggle('open', open);
    fp.setAttribute('aria-hidden', String(!open));
  }

  function openAddToPlaylistModal(trackId) {
    state.pendingAddTrackId = trackId;
    const listEl = document.getElementById('add-to-playlist-list');
    if (!state.playlists.length) {
      listEl.innerHTML = `
        <div class="empty-state" style="padding:18px;">
          <p style="margin-bottom:12px;">${t('library.emptyPlaylists')}</p>
          <button class="pill-btn primary" id="quick-create-pl-from-add" type="button">${t('library.createPlaylist')}</button>
        </div>`;
    } else {
      listEl.innerHTML = state.playlists.map(pl => `
        <button class="sidebar-playlist-item glass-card" data-confirm-add-pl="${pl.id}" type="button" style="padding:12px 14px;">
          <span>${escapeXml(pl.name)}</span>
          <span class="badge accent-badge">${t('actions.add')}</span>
        </button>
      `).join('');
    }
    document.getElementById('add-to-playlist-modal').showModal();
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    document.querySelectorAll('[data-view]').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });
    document.getElementById('brand-home-btn').addEventListener('click', () => switchView('home'));
    document.getElementById('quick-theme-btn').addEventListener('click', () => switchView('themes'));
    document.getElementById('explore-moods-btn').addEventListener('click', () => switchView('moods'));

    document.getElementById('mobile-menu-btn').addEventListener('click', openMobileSidebar);
    document.getElementById('sidebar-close-btn').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebar-backdrop').addEventListener('click', closeMobileSidebar);

    const onLangChange = (val) => {
      state.lang = val;
      saveStorage(STORAGE_KEYS.LANG, val);
      document.getElementById('language-select').value = val;
      document.getElementById('settings-language-select').value = val;
      applyTranslations();
    };
    document.getElementById('language-select').addEventListener('change', e => onLangChange(e.target.value));
    document.getElementById('settings-language-select').addEventListener('change', e => onLangChange(e.target.value));

    const searchInput = document.getElementById('global-search');
    const clearSearch = document.getElementById('clear-search-btn');
    searchInput.addEventListener('input', e => {
      state.searchQuery = e.target.value;
      clearSearch.hidden = !state.searchQuery;
      if (state.currentView !== 'library' && state.searchQuery.trim()) {
        switchView('library');
        setLibraryTab('all');
      } else {
        renderLibrary();
      }
    });
    clearSearch.addEventListener('click', () => {
      searchInput.value = '';
      state.searchQuery = '';
      clearSearch.hidden = true;
      renderLibrary();
    });

    document.querySelectorAll('[data-lib-tab]').forEach(btn => {
      btn.addEventListener('click', () => setLibraryTab(btn.dataset.libTab));
    });
    document.getElementById('library-category-filter').addEventListener('change', e => {
      state.categoryFilter = e.target.value;
      renderLibrary();
    });
    document.getElementById('library-sort').addEventListener('change', e => {
      state.sortBy = e.target.value;
      renderLibrary();
    });

    document.getElementById('play-featured-btn').addEventListener('click', () => {
      state.queue = TRACKS.map(t => t.id);
      loadTrack(TRACKS[0].id, true);
    });
    document.getElementById('play-mood-all-btn').addEventListener('click', () => {
      const matching = TRACKS.filter(tr => tr.moods.includes(state.selectedMood));
      if (matching.length) {
        state.queue = matching.map(t => t.id);
        loadTrack(matching[0].id, true);
      }
    });

    // Discover filter actions
    document.getElementById('discover-clear-filter-btn').addEventListener('click', () => {
      state.discoverFilter = null;
      renderDiscover();
    });
    document.getElementById('discover-play-filtered-btn').addEventListener('click', () => {
      if (!state.discoverFilter) return;
      const { type, value } = state.discoverFilter;
      const filtered = TRACKS.filter(tr => type === 'language' ? tr.language === value : tr.genre === value);
      if (filtered.length) {
        state.queue = filtered.map(t => t.id);
        loadTrack(filtered[0].id, true);
      }
    });

    // Queue Drawer
    const queueDrawer = document.getElementById('queue-drawer');
    document.getElementById('toggle-queue-btn').addEventListener('click', () => {
      queueDrawer.hidden = !queueDrawer.hidden;
    });
    document.getElementById('close-queue-btn').addEventListener('click', () => {
      queueDrawer.hidden = true;
    });
    document.getElementById('clear-queue-btn').addEventListener('click', clearQueue);

    // Delegated clicks
    document.addEventListener('click', e => {
      const playNextBtn = e.target.closest('[data-play-next]');
      if (playNextBtn) { e.stopPropagation(); playNextInQueue(playNextBtn.dataset.playNext); return; }

      const addQueueBtn = e.target.closest('[data-add-queue]');
      if (addQueueBtn) { e.stopPropagation(); addToQueue(addQueueBtn.dataset.addQueue); return; }

      const remQueueBtn = e.target.closest('[data-remove-queue]');
      if (remQueueBtn) { e.stopPropagation(); removeFromQueue(Number(remQueueBtn.dataset.removeQueue)); return; }

      const favBtn = e.target.closest('[data-fav-track]');
      if (favBtn) { e.stopPropagation(); toggleFavorite(favBtn.dataset.favTrack); return; }

      const addPlBtn = e.target.closest('[data-open-add-playlist]');
      if (addPlBtn) { e.stopPropagation(); openAddToPlaylistModal(addPlBtn.dataset.openAddPlaylist); return; }

      const remPlBtn = e.target.closest('[data-remove-from-playlist]');
      if (remPlBtn) {
        e.stopPropagation();
        const [plId, trId] = remPlBtn.dataset.removeFromPlaylist.split(':');
        removeTrackFromPlaylist(plId, trId);
        return;
      }

      const delPlBtn = e.target.closest('[data-delete-playlist]');
      if (delPlBtn) { e.stopPropagation(); deletePlaylist(delPlBtn.dataset.deletePlaylist); return; }

      const confirmPlBtn = e.target.closest('[data-confirm-add-pl]');
      if (confirmPlBtn) {
        addTrackToPlaylist(confirmPlBtn.dataset.confirmAddPl, state.pendingAddTrackId);
        document.getElementById('add-to-playlist-modal').close();
        return;
      }

      if (e.target.id === 'quick-create-pl-from-add') {
        document.getElementById('add-to-playlist-modal').close();
        document.getElementById('playlist-modal').showModal();
        return;
      }

      const discFilter = e.target.closest('[data-discover-filter]');
      if (discFilter) {
        const [type, value] = discFilter.dataset.discoverFilter.split(':');
        state.discoverFilter = { type, value };
        renderDiscover();
        return;
      }

      const playTrackEl = e.target.closest('[data-play-track]');
      if (playTrackEl) {
        if (!state.queue.includes(playTrackEl.dataset.playTrack)) {
          state.queue = TRACKS.map(t => t.id);
        }
        loadTrack(playTrackEl.dataset.playTrack, true);
        return;
      }

      const playQueueEl = e.target.closest('[data-play-queue]');
      if (playQueueEl) {
        const ids = playQueueEl.dataset.playQueue.split(',').filter(Boolean);
        if (ids.length) {
          state.queue = ids;
          loadTrack(ids[0], true);
        }
        return;
      }

      const jumpCat = e.target.closest('[data-jump-category]');
      if (jumpCat) {
        state.categoryFilter = jumpCat.dataset.jumpCategory;
        switchView('library');
        setLibraryTab('all');
        return;
      }

      const jumpLib = e.target.closest('[data-jump-library]');
      if (jumpLib) {
        switchView('library');
        setLibraryTab(jumpLib.dataset.jumpLibrary);
        return;
      }

      const openPlTab = e.target.closest('[data-open-playlist-tab]');
      if (openPlTab) {
        switchView('library');
        setLibraryTab('playlists');
        return;
      }

      const moodCard = e.target.closest('[data-select-mood]');
      if (moodCard) {
        state.selectedMood = moodCard.dataset.selectMood;
        renderMoods();
        return;
      }

      const themeCard = e.target.closest('[data-select-theme]');
      if (themeCard) {
        applyTheme(themeCard.dataset.selectTheme, true);
        return;
      }

      const closeDlg = e.target.closest('[data-close-dialog]');
      if (closeDlg) {
        document.getElementById(closeDlg.dataset.closeDialog).close();
      }
    });

    // Player controls
    document.getElementById('mini-play-btn').addEventListener('click', togglePlayPause);
    document.getElementById('full-play-btn').addEventListener('click', togglePlayPause);
    document.getElementById('mini-next-btn').addEventListener('click', playNext);
    document.getElementById('full-next-btn').addEventListener('click', playNext);
    document.getElementById('mini-prev-btn').addEventListener('click', playPrev);
    document.getElementById('full-prev-btn').addEventListener('click', playPrev);
    document.getElementById('mini-shuffle-btn').addEventListener('click', toggleShuffle);
    document.getElementById('full-shuffle-btn').addEventListener('click', toggleShuffle);
    document.getElementById('mini-repeat-btn').addEventListener('click', cycleRepeat);
    document.getElementById('full-repeat-btn').addEventListener('click', cycleRepeat);
    document.getElementById('mini-mute-btn').addEventListener('click', toggleMute);
    document.getElementById('full-mute-btn').addEventListener('click', toggleMute);
    document.getElementById('mini-fav-btn').addEventListener('click', () => toggleFavorite(state.currentTrackId));
    document.getElementById('full-fav-btn').addEventListener('click', () => toggleFavorite(state.currentTrackId));
    document.getElementById('full-add-playlist-btn').addEventListener('click', () => openAddToPlaylistModal(state.currentTrackId));

    document.getElementById('mini-volume-slider').addEventListener('input', e => setVolume(e.target.value));
    document.getElementById('full-volume-slider').addEventListener('input', e => setVolume(e.target.value));

    const onSeek = (pct) => {
      if (audioEl.duration) audioEl.currentTime = (pct / 100) * audioEl.duration;
    };
    document.getElementById('mini-seek-slider').addEventListener('input', e => onSeek(e.target.value));
    document.getElementById('full-seek-slider').addEventListener('input', e => onSeek(e.target.value));
    document.getElementById('mini-progress-track').addEventListener('click', e => {
      const rect = e.currentTarget.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      onSeek(Math.max(0, Math.min(100, pct)));
    });

    document.getElementById('expand-full-btn').addEventListener('click', () => toggleFullPlayer(true));
    document.getElementById('header-expand-player-btn').addEventListener('click', () => toggleFullPlayer(true));
    document.getElementById('mini-expand-trigger').addEventListener('click', () => toggleFullPlayer(true));
    document.getElementById('collapse-full-btn').addEventListener('click', () => toggleFullPlayer(false));

    document.getElementById('sidebar-new-playlist-btn').addEventListener('click', () => document.getElementById('playlist-modal').showModal());
    document.getElementById('library-new-playlist-btn').addEventListener('click', () => document.getElementById('playlist-modal').showModal());
    document.getElementById('open-shortcuts-btn').addEventListener('click', () => document.getElementById('shortcuts-modal').showModal());

    document.getElementById('playlist-form').addEventListener('submit', e => {
      e.preventDefault();
      const input = document.getElementById('playlist-name-input');
      createPlaylist(input.value);
      input.value = '';
      document.getElementById('playlist-modal').close();
    });

    document.getElementById('settings-theme-select').addEventListener('change', e => applyTheme(e.target.value, true));
    document.getElementById('setting-volume').addEventListener('input', e => setVolume(e.target.value));
    document.getElementById('setting-autoplay').addEventListener('change', e => {
      state.autoplay = e.target.checked;
      saveStorage(STORAGE_KEYS.AUTOPLAY, String(state.autoplay));
    });
    document.getElementById('setting-animations').addEventListener('change', e => {
      state.animations = e.target.checked;
      saveStorage(STORAGE_KEYS.ANIMATIONS, String(state.animations));
      document.body.classList.toggle('no-animations', !state.animations);
    });
    document.getElementById('setting-equalizer').addEventListener('change', e => {
      state.equalizer = e.target.checked;
      saveStorage(STORAGE_KEYS.EQUALIZER, String(state.equalizer));
      document.body.classList.toggle('no-eq', !state.equalizer);
    });
    document.getElementById('reset-preferences-btn').addEventListener('click', () => {
      state.theme = DEFAULT_SETTINGS.theme;
      state.lang = DEFAULT_SETTINGS.lang;
      state.volume = DEFAULT_SETTINGS.volume;
      state.autoplay = DEFAULT_SETTINGS.autoplay;
      state.animations = DEFAULT_SETTINGS.animations;
      state.equalizer = DEFAULT_SETTINGS.equalizer;

      saveStorage(STORAGE_KEYS.THEME, state.theme);
      saveStorage(STORAGE_KEYS.LANG, state.lang);
      saveStorage(STORAGE_KEYS.VOLUME, String(state.volume));
      saveStorage(STORAGE_KEYS.AUTOPLAY, String(state.autoplay));
      saveStorage(STORAGE_KEYS.ANIMATIONS, String(state.animations));
      saveStorage(STORAGE_KEYS.EQUALIZER, String(state.equalizer));

      applyTheme(state.theme, false);
      applyPreferencesUI();
      applyTranslations();
      showToast(t('toast.resetDone'));
    });

    // Artwork fallback if a local image in assets/artwork/ is missing
    document.addEventListener('error', e => {
      const img = e.target;
      if (img && img.tagName === 'IMG' && !img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = 'true';
        const tr = img.dataset.trackId ? getTrackById(img.dataset.trackId) : null;
        img.src = getFallbackArtwork(tr);
      }
    }, true);

    audioEl.addEventListener('loadedmetadata', () => {
      const durStr = formatTime(audioEl.duration || 0);
      document.getElementById('mini-total-time').textContent = durStr;
      document.getElementById('full-total-time').textContent = durStr;
    });

    audioEl.addEventListener('error', () => {
      updatePlayStateUI(false);
      showToast(t('toast.audioUnavailable'));
    });

    audioEl.addEventListener('timeupdate', () => {
      const dur = audioEl.duration || 0;
      const cur = audioEl.currentTime || 0;
      const pct = dur ? (cur / dur) * 100 : 0;

      document.getElementById('mini-progress-fill').style.width = `${pct}%`;
      document.getElementById('mini-seek-slider').value = pct;
      document.getElementById('full-seek-slider').value = pct;

      const curStr = formatTime(cur);
      const durStr = formatTime(dur);
      document.getElementById('mini-current-time').textContent = curStr;
      document.getElementById('mini-total-time').textContent = durStr;
      document.getElementById('full-current-time').textContent = curStr;
      document.getElementById('full-total-time').textContent = durStr;

      updateActiveLyric(cur, dur);
    });

    audioEl.addEventListener('ended', () => {
      if (state.repeatMode === 'one') {
        audioEl.currentTime = 0;
        playAudio();
      } else if (state.repeatMode === 'all' || state.autoplay) {
        playNext();
      } else {
        updatePlayStateUI(false);
      }
    });

    document.addEventListener('keydown', e => {
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.code === 'Space') { e.preventDefault(); togglePlayPause(); }
      else if (e.code === 'ArrowRight') { audioEl.currentTime = Math.min(audioEl.duration || 0, audioEl.currentTime + 5); }
      else if (e.code === 'ArrowLeft') { audioEl.currentTime = Math.max(0, audioEl.currentTime - 5); }
      else if (e.code === 'ArrowUp') { e.preventDefault(); setVolume(state.volume + 10); }
      else if (e.code === 'ArrowDown') { e.preventDefault(); setVolume(state.volume - 10); }
      else if (e.key.toLowerCase() === 'n') playNext();
      else if (e.key.toLowerCase() === 'p') playPrev();
      else if (e.key.toLowerCase() === 'm') toggleMute();
      else if (e.key.toLowerCase() === 's') toggleShuffle();
      else if (e.key.toLowerCase() === 'r') cycleRepeat();
      else if (e.key.toLowerCase() === 'f') toggleFullPlayer();
      else if (e.key === 'Escape') {
        toggleFullPlayer(false);
        queueDrawer.hidden = true;
      }
    });
  }

  function setLibraryTab(tab) {
    state.libraryTab = tab;
    document.querySelectorAll('[data-lib-tab]').forEach(btn => {
      const active = btn.dataset.libTab === tab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    renderLibrary();
  }

  function init() {
    loadStorage();
    applyTheme(state.theme, false);
    applyPreferencesUI();
    applyTranslations();
    if (TRACKS.length) loadTrack(state.currentTrackId, false);
    bindEvents();

    setTimeout(() => {
      document.getElementById('splash-loader').classList.add('hidden');
    }, 650);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
