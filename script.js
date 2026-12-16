(() => {
  document.documentElement.classList.add("js-ready");

  // Configurable Wedding Target Date
  const WEDDING_TARGET_DATE = new Date("2027-02-15T17:00:00+05:30");
  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // =========================================
  // 0. INTERNATIONALIZATION (GUJARATI DEFAULT)
  // =========================================
  const GUJARATI_DIGITS = ["૦", "૧", "૨", "૩", "૪", "૫", "૬", "૭", "૮", "૯"];
  let currentLang = "gu";

  const LANG_LABELS = {
    gu: "ગુજરાતી",
    "gu-Latn": "Gujarglish",
    en: "English"
  };

  const TRANSLATIONS = {
    gu: {
      pageTitle: "વિનીત અને હર્ષિની — લગ્ન આમંત્રણ",
      splashAria: "લગ્નનું આમંત્રણ ખોલવા માટે ટૅપ કરો",
      tapToOpen: "ખોલવા માટે ટૅપ કરો",
      skipEnvelope: "છોડો →",
      skipEnvelopeAria: "એનિમેશન છોડીને આગળ વધો",
      langToggleAria: "ભાષા બદલો",
      audioAria: "સંગીત ચાલુ અથવા બંધ કરો",
      audioTitle: "સંગીત ચાલુ/બંધ કરો",
      groomName: "વિનીત",
      groomParents:
        '<span class="parent-relation">સુપુત્ર:</span><span class="parent-name">શ્રી પુરુષોત્તમભાઈ મનજીભાઈ ચૌહાણ</span><span class="parent-conj">અને</span><span class="parent-name">શ્રીમતી જયશ્રીબેન પુરુષોત્તમભાઈ ચૌહાણ</span>',
      ampersand: "સંગે",
      brideName: "હર્ષિની",
      brideParents:
        '<span class="parent-relation">સુપુત્રી:</span><span class="parent-name">શ્રી અશ્વિનભાઈ ગોવિંદભાઈ દીવાની</span><span class="parent-conj">અને</span><span class="parent-name">શ્રીમતી રસીલાબેન અશ્વિનભાઈ દીવાની</span>',
      brideCity: "બેલગાવી, કર્ણાટક",
      heroWeekday: "સોમવાર",
      heroDate: "૧૫ ફેબ્રુઆરી ૨૦૨૭",
      heroTime: "સાંજે ૦૫:૦૦ વાગ્યાથી",
      scrollStoryAria: "અમારી વાર્તા પર જાઓ",
      watermark1: "અતૂટ સ્નેહ • અતૂટ સ્નેહ • અતૂટ સ્નેહ • અતૂટ સ્નેહ",
      watermark2: "હંમેશ માટે સંગાથે • અનંત પ્રેમ",
      watermark3: "અતૂટ સ્નેહ • મારા હૃદયપૂર્વક",
      ourStoryTitle: "અમારી વાર્તા",
      polaroid1: "જ્યાંથી શરૂઆત થઈ",
      polaroid2: "એક અતૂટ વચન",
      polaroid3: "હંમેશ માટે સંગાથે",
      scrollWelcomeAria: "સ્વાગત સંદેશ પર જાઓ",
      pullTriggerAria: "સ્વાગત પત્ર ખોલવા માટે નીચે ખેંચો",
      tasselAlt: "ફૂલોનું તોરણ",
      pullDown: "નીચે ખેંચો",
      welcomeHeading: 'સુસ્વાગતમ <span class="welcome-heart">♡</span>',
      welcomeCopy:
        "તમારી હાજરી અમારા ખાસ દિવસમાં હૂંફ અને આનંદ ઉમેરે છે. અમે સાથે મળીને આ સુંદર નવા અધ્યાયની શરૂઆત કરી રહ્યા છીએ ત્યારે તમે અમારી સાથે છો તે જાણીને અમને ખરેખર ખૂબ આનંદ થાય છે.",
      eventsSubtitle: "માંગલિક પ્રસંગો",
      mandavoTitle: "માંડવો",
      mandavoAlt: "ગણેશ પૂજન અને માંડવો",
      eventsDate: "૧૩ ફેબ્રુઆરી ૨૦૨૭",
      mandavoTime: "સવારે ૦૮:૦૦ કલાકે",
      mameraTitle: "મામેરું",
      mameraAlt: "પરંપરાગત મામેરું",
      mameraTime: "બપોરે ૦૩:૦૦ કલાકે",
      jaanTitle: "જાન પ્રસ્થાન",
      jaanAlt: "છત્રપતિ સંભાજીનગરથી બેલગાવી જતી શણગારેલી જાન બસ",
      jaanTime: "રાત્રે ૧૦:૦૦ કલાકે",
      sangeetTitle: "સંગીત",
      sangeetAlt: "સંગીત સમારોહ માટે તબલા, ઢોલક અને ઘૂંઘરૂ",
      sangeetDate: "૧૪ ફેબ્રુઆરી ૨૦૨૭",
      sangeetTime: "સાંજે ૦૭:૦૦ કલાકે",
      haldiTitle: "હળદી",
      haldiAlt: "હળદીની રસમ માટે હળદર અને ફૂલોની સજાવટ",
      haldiTime: "સવારે ૦૮:૩૦ કલાકે",
      vivaahTitle: "હસ્ત મેળાપ",
      vivaahAlt: "હસ્ત મેળાપ માટે ફૂલોનો મંડપ અને વરમાળા",
      vivaahDate: "૧૫ ફેબ્રુઆરી ૨૦૨૭",
      vivaahTime: "સાંજે ૦૫:૦૦ કલાકે",
      locationSambhajinagar: "સ્થળ: પાટીદાર ભવન, છત્રપતિ સંભાજીનગર",
      locationBelagavi: "સ્થળ: શૂન્ય રિસોર્ટ, બેલગાવી",
      nextSectionAria: "આગળનો પ્રસંગ",
      venueSubtitle: "શુભ મિલન સ્થળ",
      venueTitle: "પ્રસંગ સ્થળ",
      venueDirectionsHeading: "પ્રસંગ સ્થળ અને દિશાનિર્દેશ",
      venueStop1Label: "માંડવો, મામેરું અને જાન પ્રસ્થાન",
      venueStop1Name: "પાટીદાર ભવન",
      venueStop1Address: "છત્રપતિ સંભાજીનગર",
      venueStop2Label: "સંગીત, હળદી અને હસ્ત મેળાપ",
      venueStop2Name: "શૂન્ય રિસોર્ટ",
      venueStop2Address: "બેલગાવી, કર્ણાટક",
      getDirections: "દિશા મેળવો",
      scrollCalendarAria: "કૅલેન્ડર પર જાઓ",
      calendarEyebrow: "તારીખ નોંધી રાખશો",
      calendarHeading: "શુભ તારીખ",
      calendarMonth: "ફેબ્રુઆરી ૨૦૨૭",
      calendarWeekdays: ["ર", "સો", "મં", "બુ", "ગુ", "શુ", "શ"],
      scrollCountdownAria: "કાઉન્ટડાઉન પર જાઓ",
      countdownTitle: "શુભ ઘડીની<br />પ્રતીક્ષા",
      cdMonths: "મહિના",
      cdWeeks: "અઠવાડિયાં",
      cdDays: "દિવસો",
      cdHours: "કલાક",
      footerEyebrow: "સ્નેહ અને આભાર સહ",
      footerCouple: "વિનીત અને હર્ષિની",
      footerTagline:
        "પુરુષોત્તમ મનજીભાઈ ચૌહાણ<br />રોમિત પુરુષોત્તમભાઈ ચૌહાણ<br />",
      backToTop: "ઉપર જાઓ",
      shareAria: "લગ્નનું આમંત્રણ શેર કરો",
      shareTitle: "આમંત્રણ શેર કરો",
      shareDialogTitle: "વિનીત અને હર્ષિની — લગ્ન આમંત્રણ",
      shareDialogText:
        "૧૫ ફેબ્રુઆરી ૨૦૨૭ના રોજ વિનીત અને હર્ષિનીના શુભ લગ્ન પ્રસંગે પધારવા આપને હાર્દિક આમંત્રણ છે!",
      shareCopied: "આમંત્રણની લિંક કૉપી થઈ ગઈ છે!"
    },
    "gu-Latn": {
      pageTitle: "Vinit ane Hershini — Lagn Aamantran",
      splashAria: "Lagn nu aamantran kholva mate tap karo",
      tapToOpen: "KHOLVA MATE TAP KARO",
      skipEnvelope: "Skip →",
      skipEnvelopeAria: "Animation chhodine aagal vadho",
      langToggleAria: "Bhasha badlo",
      audioAria: "Sangeet chalu ke bandh karo",
      audioTitle: "Sangeet chalu/bandh karo",
      groomName: "Vinit",
      groomParents:
        '<span class="parent-relation">Suputra:</span><span class="parent-name">Shri Purushottambhai Manjibhai Chauhan</span><span class="parent-conj">ane</span><span class="parent-name">Shrimati Jayshreeben Purushottambhai Chauhan</span>',
      ampersand: "Sange",
      brideName: "Hershini",
      brideParents:
        '<span class="parent-relation">Suputri:</span><span class="parent-name">Shri Ashwinbhai Govindbhai Diwani</span><span class="parent-conj">ane</span><span class="parent-name">Shrimati Rasilaben Ashwinbhai Diwani</span>',
      brideCity: "BELAGAVI, KARNATAKA",
      heroWeekday: "SOMWAR",
      heroDate: "15 FEBRUARY 2027",
      heroTime: "SANJE 05:00 VAGYATHI",
      scrollStoryAria: "Amari Varta par jao",
      watermark1: "atut sneh • atut sneh • atut sneh • atut sneh",
      watermark2: "hamesh mate sangathe • anant prem",
      watermark3: "atut sneh • mara hridaypurvak",
      ourStoryTitle: "AMARI VARTA",
      polaroid1: "Jyathi Sharuat Thai",
      polaroid2: "Ek Atut Vachan",
      polaroid3: "Hamesh Mate Sangathe",
      scrollWelcomeAria: "Swagat Sandesh par jao",
      pullTriggerAria: "Swagat patra kholva mate niche khencho",
      tasselAlt: "Phoolo nu Toran",
      pullDown: "NICHE KHENCHO",
      welcomeHeading: 'Suswagatam <span class="welcome-heart">♡</span>',
      welcomeCopy:
        "Tamari hajri amara khas divas ma hunf ane aanand umere chhe. Ame sathe maline aa sundar nava adhyay ni sharuat kari rahya chhiye tyare tame amari sathe chho te janine amne kharekhar khub aanand thay chhe.",
      eventsSubtitle: "MANGALIK PRASANGO",
      mandavoTitle: "MANDAVO",
      mandavoAlt: "Ganesh Pujan ane Mandavo",
      eventsDate: "13 FEBRUARY 2027",
      mandavoTime: "SAVARE 08:00 KALAKE",
      mameraTitle: "MAMERU",
      mameraAlt: "Paramparagat Mameru",
      mameraTime: "BAPORE 03:00 KALAKE",
      jaanTitle: "JAAN PRASTHAN",
      jaanAlt:
        "Chhatrapati Sambhajinagar thi Belagavi jati shangareli Jaan bus",
      jaanTime: "RATRE 10:00 KALAKE",
      sangeetTitle: "SANGEET",
      sangeetAlt: "Sangeet samaroh mate tabla, dholak ane ghungroo",
      sangeetDate: "14 FEBRUARY 2027",
      sangeetTime: "SANJE 07:00 KALAKE",
      haldiTitle: "HALDI",
      haldiAlt: "Haldi ni rasam mate haldi ane phoolo ni sajavat",
      haldiTime: "SAVARE 08:30 KALAKE",
      vivaahTitle: "HAST MELAP",
      vivaahAlt: "Hast Melap mate phoolo no mandap ane varmala",
      vivaahDate: "15 FEBRUARY 2027",
      vivaahTime: "SANJE 05:00 KALAKE",
      locationSambhajinagar: "Sthal: Patidar Bhavan, Chhatrapati Sambhajinagar",
      locationBelagavi: "Sthal: Shoonya Resort, Belagavi",
      nextSectionAria: "Aagal no prasang",
      venueSubtitle: "SHUBH MILAN STHAL",
      venueTitle: "PRASANG STHAL",
      venueDirectionsHeading: "PRASANG STHAL ANE DISHANIRDESH",
      venueStop1Label: "MANDAVO, MAMERU ANE JAAN PRASTHAN",
      venueStop1Name: "PATIDAR BHAVAN",
      venueStop1Address: "Chhatrapati Sambhajinagar",
      venueStop2Label: "SANGEET, HALDI ANE HAST MELAP",
      venueStop2Name: "SHOONYA RESORT",
      venueStop2Address: "Belagavi, Karnataka",
      getDirections: "DISHA MELVO",
      scrollCalendarAria: "Calendar par jao",
      calendarEyebrow: "TARIKH NONDHI RAKHSHO",
      calendarHeading: "SHUBH TARIKH",
      calendarMonth: "FEBRUARY 2027",
      calendarWeekdays: ["Ra", "So", "Ma", "Bu", "Gu", "Shu", "Sha"],
      scrollCountdownAria: "Countdown par jao",
      countdownTitle: "SHUBH GHADI NI<br />PRATIKSHA",
      cdMonths: "MAHINA",
      cdWeeks: "ATHAVADIYA",
      cdDays: "DIVASO",
      cdHours: "KALAK",
      footerEyebrow: "SNEH ANE AABHAR SAH",
      footerCouple: "Vinit ane Hershini",
      footerTagline:
        "Purushottam Manjibhai Chauhan<br />Romit Purushottambhai Chauhan<br />",
      backToTop: "Upar jao",
      shareAria: "Lagn nu aamantran share karo",
      shareTitle: "Aamantran share karo",
      shareDialogTitle: "Vinit ane Hershini — Lagn Aamantran",
      shareDialogText:
        "15 February 2027 na roj Vinit ane Hershini na shubh lagn prasange padharva aapne hardik aamantran chhe!",
      shareCopied: "Aamantran ni link copy thai gai chhe!"
    },
    en: {
      pageTitle: "Vinit & Hershini — Wedding Invitation",
      splashAria: "Tap to open wedding invitation",
      tapToOpen: "TAP TO OPEN",
      skipEnvelope: "Skip →",
      skipEnvelopeAria: "Skip envelope animation",
      langToggleAria: "Switch language",
      audioAria: "Toggle background music",
      audioTitle: "Toggle background music",
      groomName: "Vinit",
      groomParents:
        '<span class="parent-relation">Son of:</span><span class="parent-name">Shri Purushottambhai Manjibhai Chauhan</span><span class="parent-conj">&amp;</span><span class="parent-name">Shrimati Jayshreeben Purushottambhai Chauhan</span>',
      ampersand: "&",
      brideName: "Hershini",
      brideParents:
        '<span class="parent-relation">Daughter of:</span><span class="parent-name">Shri Ashwinbhai Govindbhai Diwani</span><span class="parent-conj">&amp;</span><span class="parent-name">Shrimati Rasilaben Ashwinbhai Diwani</span>',
      brideCity: "BELAGAVI, KARNATAKA",
      heroWeekday: "MONDAY",
      heroDate: "15 FEBRUARY 2027",
      heroTime: "AT 05:00 PM ONWARDS",
      scrollStoryAria: "Scroll down to Our Story",
      watermark1: "i love you • i love you • i love you • i love you",
      watermark2: "forever & always • eternal devotion",
      watermark3: "i love you • i love you • my whole heart",
      ourStoryTitle: "OUR STORY",
      polaroid1: "Where It Began",
      polaroid2: "A Timeless Promise",
      polaroid3: "Forever & Always",
      scrollWelcomeAria: "Scroll down to Welcome Scroll",
      pullTriggerAria: "Pull down to unroll welcome scroll",
      tasselAlt: "Floral Tassel Ornament",
      pullDown: "PULL DOWN",
      welcomeHeading: 'Welcome <span class="welcome-heart">♡</span>',
      welcomeCopy:
        "Your presence adds warmth and joy to our special day. We are truly delighted to have you with us as we begin this beautiful new chapter together.",
      eventsSubtitle: "TIMELINE OF EVENTS",
      mandavoTitle: "MANDAVO",
      mandavoAlt: "Ganesh Pooja",
      eventsDate: "13 FEBRUARY 2027",
      mandavoTime: "08:00 AM",
      mameraTitle: "MAMERA",
      mameraAlt: "Traditional maternal family gifts",
      mameraTime: "03:00 PM",
      jaanTitle: "JAAN PRASTHAN",
      jaanAlt:
        "Decorated wedding bus travelling from Chhatrapati Sambhajinagar to Belagavi",
      jaanTime: "10:00 PM",
      sangeetTitle: "SANGEET",
      sangeetAlt: "Tabla, dholak, and ghungroo bells for Sangeet celebration",
      sangeetDate: "14 FEBRUARY 2027",
      sangeetTime: "07:00 PM",
      haldiTitle: "HALDI",
      haldiAlt: "Turmeric bowl and marigolds for the Haldi ceremony",
      haldiTime: "08:30 AM",
      vivaahTitle: "HAST MELAP",
      vivaahAlt: "Floral wedding mandap and varmala garlands for Hast Melap",
      vivaahDate: "15 FEBRUARY 2027",
      vivaahTime: "05:00 PM",
      locationSambhajinagar: "Venue: Patidar Bhavan, Chhatrapati Sambhajinagar",
      locationBelagavi: "Venue: Shoonya Resort, Belagavi",
      nextSectionAria: "Next section",
      venueSubtitle: "WHERE WE UNITE",
      venueTitle: "OUR VENUE",
      venueDirectionsHeading: "CELEBRATION VENUES & DIRECTIONS",
      venueStop1Label: "MANDAVO, MAMERA & JAAN PRASTHAN",
      venueStop1Name: "PATIDAR BHAVAN",
      venueStop1Address: "Chhatrapati Sambhajinagar",
      venueStop2Label: "SANGEET, HALDI & HAST MELAP",
      venueStop2Name: "SHOONYA RESORT",
      venueStop2Address: "Belagavi, Karnataka",
      getDirections: "GET DIRECTIONS",
      scrollCalendarAria: "Scroll down to Calendar",
      calendarEyebrow: "MARK YOUR CALENDAR",
      calendarHeading: "THE DATE",
      calendarMonth: "FEBRUARY 2027",
      calendarWeekdays: ["S", "M", "T", "W", "T", "F", "S"],
      scrollCountdownAria: "Scroll down to countdown",
      countdownTitle: "THE COUNTDOWN<br />BEGINS",
      cdMonths: "MONTHS",
      cdWeeks: "WEEKS",
      cdDays: "DAYS",
      cdHours: "HOURS",
      footerEyebrow: "WITH LOVE & GRATITUDE",
      footerCouple: "Vinit & Hershini",
      footerTagline:
        "Purushottam Manjibhai Chauhan<br />Romit Purushottambhai Chauhan<br />",
      backToTop: "Back to top",
      shareAria: "Share wedding invitation",
      shareTitle: "Share invitation",
      shareDialogTitle: "Vinit & Hershini — Wedding Invitation",
      shareDialogText:
        "You're invited to celebrate the wedding of Vinit & Hershini on 15 February 2027!",
      shareCopied: "Invitation link copied!"
    }
  };

  function formatNumberForLang(value, lang = currentLang) {
    const str = String(value);
    if (lang !== "gu") return str;
    return str.replace(/\d/g, (digit) => GUJARATI_DIGITS[Number(digit)]);
  }

  function segmentGraphemes(text, lang) {
    if (typeof Intl !== "undefined" && Intl.Segmenter) {
      const segmenter = new Intl.Segmenter(lang, { granularity: "grapheme" });
      return Array.from(segmenter.segment(text), (item) => item.segment);
    }
    return lang === "gu" ? [text] : [...text];
  }

  // =========================================
  // 1. HERO CHARACTER-BY-CHARACTER STAGGER
  // =========================================
  function prepareStaggeredNames(lang = currentLang) {
    const nameEls = document.querySelectorAll("[data-stagger-name]");
    nameEls.forEach((el, groupIdx) => {
      const text = el.getAttribute("data-stagger-name") || el.textContent.trim();
      el.textContent = "";
      const baseDelay = groupIdx === 0 ? 0.16 : 0.42;
      const units = segmentGraphemes(text, lang);

      units.forEach((unit, idx) => {
        const span = document.createElement("span");
        span.className = "char";
        span.textContent = unit === " " ? "\u00A0" : unit;
        span.style.transitionDelay = `${(baseDelay + idx * 0.055).toFixed(3)}s`;
        el.appendChild(span);
      });
    });
  }

  // =========================================
  // 2. SPLASH ENVELOPE 4-SCENE STATE MACHINE & AUDIO UNLOCK
  //    State lifecycle: CLOSED -> OPENING (Scenes 1-3) -> OPENED (Scene 4)
  // =========================================
  const ENVELOPE_STATE = {
    CLOSED: "CLOSED",
    OPENING: "OPENING",
    OPENED: "OPENED"
  };

  const splashOverlay = document.getElementById("splash-overlay");
  const splashStage = document.getElementById("splash-stage");
  const splashPetalsEl = document.getElementById("splash-petals");
  const envelopeVideo = document.getElementById("envelope-video");
  const skipEnvelopeBtn = document.getElementById("skip-envelope-btn");
  const heroContent = document.getElementById("hero-content");
  const bgMusic = document.getElementById("bg-music");
  const audioToggle = document.getElementById("audio-toggle");
  const iconSoundOn = document.getElementById("icon-sound-on");
  const iconSoundOff = document.getElementById("icon-sound-off");

  let envelopeState = ENVELOPE_STATE.CLOSED;
  let musicPlaying = false;
  let startStallTimer = null;
  let midPlayStallTimer = null;
  let scene2Timer = null;
  let scene3Timer = null;
  let scene4Timer = null;
  let hardMaxTimer = null;
  let volumeRampTimer = null;
  let fallbackTriggered = false;
  let bellContext = null;
  let bellMasterGain = null;

  function updateAudioUI(playing) {
    musicPlaying = playing;
    if (!audioToggle || !iconSoundOn || !iconSoundOff) return;
    audioToggle.classList.toggle("is-playing", playing);
    audioToggle.setAttribute("aria-pressed", String(playing));
    iconSoundOn.classList.toggle("hidden", !playing);
    iconSoundOff.classList.toggle("hidden", playing);
  }

  function startMusic(initialVolume = 0.45) {
    if (!bgMusic) return;
    try {
      bgMusic.volume = initialVolume;
      const promise = bgMusic.play();
      if (promise && typeof promise.then === "function") {
        promise
          .then(() => updateAudioUI(true))
          .catch(() => updateAudioUI(false));
      } else {
        updateAudioUI(!bgMusic.paused);
      }
    } catch (_) {
      updateAudioUI(false);
    }
  }

  function rampMusicVolume(targetVolume = 0.45, durationMs = 1100) {
    if (!bgMusic || bgMusic.paused) return;
    if (volumeRampTimer) {
      clearInterval(volumeRampTimer);
      volumeRampTimer = null;
    }
    const startVol = bgMusic.volume;
    const steps = 18;
    const stepMs = Math.max(25, Math.round(durationMs / steps));
    let currentStep = 0;

    volumeRampTimer = setInterval(() => {
      currentStep += 1;
      const t = Math.min(1, currentStep / steps);
      try {
        bgMusic.volume = Math.max(0, Math.min(1, startVol + (targetVolume - startVol) * t));
      } catch (_) {
        // Ignore read-only volume platforms (e.g. iOS hardware volume)
      }
      if (t >= 1) {
        clearInterval(volumeRampTimer);
        volumeRampTimer = null;
      }
    }, stepMs);
  }

  // Subtle synthesized bronze temple bell (ghanta) triggered synchronously on user tap
  function playAuspiciousTempleBell(gainLevel = 0.085, fundamental = 432) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      if (!bellContext) {
        bellContext = new AudioCtx();
      }
      if (bellContext.state === "suspended") {
        bellContext.resume().catch(() => {});
      }

      if (!bellMasterGain) {
        bellMasterGain = bellContext.createGain();
        bellMasterGain.gain.value = 1;
        bellMasterGain.connect(bellContext.destination);
      }

      const now = bellContext.currentTime;
      const filter = bellContext.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2400, now);
      filter.frequency.exponentialRampToValueAtTime(820, now + 2.6);
      filter.connect(bellMasterGain);

      // Authentic bronze temple bell partials
      const partials = [
        { ratio: 1.0, amp: 0.52, decay: 3.1 },
        { ratio: 2.0, amp: 0.24, decay: 2.3 },
        { ratio: 2.756, amp: 0.16, decay: 1.7 },
        { ratio: 3.98, amp: 0.08, decay: 1.15 }
      ];

      partials.forEach(({ ratio, amp, decay }) => {
        const osc = bellContext.createOscillator();
        const gain = bellContext.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(fundamental * ratio, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(gainLevel * amp, now + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

        osc.connect(gain);
        gain.connect(filter);
        osc.start(now);
        osc.stop(now + decay + 0.06);
      });
    } catch (_) {
      // Never block opening animation if Web Audio is unavailable
    }
  }

  function stopTempleBell() {
    if (!bellContext || !bellMasterGain) return;
    try {
      const now = bellContext.currentTime;
      bellMasterGain.gain.cancelScheduledValues(now);
      bellMasterGain.gain.setValueAtTime(bellMasterGain.gain.value, now);
      bellMasterGain.gain.linearRampToValueAtTime(0.0001, now + 0.28);
    } catch (_) {
      // Ignore cleanup errors
    }
  }

  if (bgMusic) {
    bgMusic.addEventListener("error", () => updateAudioUI(false));
    bgMusic.addEventListener("pause", () => updateAudioUI(false));
    bgMusic.addEventListener("play", () => updateAudioUI(true));
  }

  if (audioToggle) {
    audioToggle.addEventListener("click", () => {
      if (!bgMusic) return;
      if (musicPlaying) {
        try {
          bgMusic.pause();
        } catch (_) {
          // Ignore audio pause errors
        }
        updateAudioUI(false);
      } else {
        startMusic(0.45);
      }
    });
  }

  // Marigold & Rose Petals inside Splash Opening Stage (Scenes 1-3)
  function spawnSplashPetals() {
    if (!splashPetalsEl || prefersReducedMotion) return;
    splashPetalsEl.textContent = "";

    const configs = [
      { left: 8, size: 15, drift: 22, dur: 4.5, delay: 0.0, type: "marigold" },
      { left: 19, size: 13, drift: -16, dur: 5.1, delay: 0.3, type: "rose" },
      { left: 31, size: 16, drift: 18, dur: 4.2, delay: 0.6, type: "marigold-gold" },
      { left: 45, size: 12, drift: -20, dur: 5.4, delay: 0.2, type: "rose" },
      { left: 58, size: 15, drift: 16, dur: 4.7, delay: 0.8, type: "marigold" },
      { left: 72, size: 13, drift: -18, dur: 4.9, delay: 0.4, type: "marigold-gold" },
      { left: 84, size: 15, drift: -22, dur: 4.3, delay: 0.1, type: "rose" },
      { left: 92, size: 14, drift: -14, dur: 5.2, delay: 1.0, type: "marigold" },
      { left: 14, size: 12, drift: 16, dur: 4.8, delay: 1.4, type: "marigold-gold" },
      { left: 38, size: 14, drift: -14, dur: 4.6, delay: 1.8, type: "marigold" },
      { left: 64, size: 13, drift: 20, dur: 5.0, delay: 1.5, type: "rose" },
      { left: 79, size: 15, drift: -16, dur: 4.4, delay: 2.0, type: "marigold" }
    ];

    const svgNS = "http://www.w3.org/2000/svg";
    const frag = document.createDocumentFragment();

    configs.forEach((cfg) => {
      const wrap = document.createElement("div");
      wrap.className = "splash-petal";
      wrap.style.left = `${cfg.left}%`;
      wrap.style.width = `${cfg.size}px`;
      wrap.style.height = `${Math.round(cfg.size * 1.25)}px`;
      wrap.style.setProperty("--sp-drift", `${cfg.drift}px`);
      wrap.style.setProperty("--sp-dur", `${cfg.dur}s`);
      wrap.style.setProperty("--sp-delay", `${cfg.delay}s`);

      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 24 28");
      svg.setAttribute("width", "100%");
      svg.setAttribute("height", "100%");
      svg.setAttribute("fill", "none");

      const path = document.createElementNS(svgNS, "path");
      if (cfg.type === "rose") {
        path.setAttribute("d", "M12 2 C6 7, 3 16, 12 26 C21 16, 18 7, 12 2 Z");
        path.setAttribute("fill", "#C8195E");
        path.setAttribute("fill-opacity", "0.82");
        path.setAttribute("stroke", "#8B1848");
      } else {
        // Ruffled marigold petal
        path.setAttribute("d", "M12 3 C8 6, 5 11, 7 18 C9 23, 11 26, 12 26 C13 26, 15 23, 17 18 C19 11, 16 6, 12 3 Z");
        path.setAttribute("fill", cfg.type === "marigold-gold" ? "#FFBE2E" : "#F28518");
        path.setAttribute("fill-opacity", "0.88");
        path.setAttribute("stroke", "#B8550A");
      }
      path.setAttribute("stroke-width", "0.65");
      svg.appendChild(path);
      wrap.appendChild(svg);
      frag.appendChild(wrap);
    });

    splashPetalsEl.appendChild(frag);
  }

  function onVideoEnded() {
    // Video ends naturally; Scene 2/3 continue smoothly on timeline
    clearVideoWatchdogs();
  }

  function onVideoError() {
    triggerFallback2DOpen();
  }

  function onVideoTimeUpdate() {
    if (envelopeState !== ENVELOPE_STATE.OPENING || !envelopeVideo) return;
    if (envelopeVideo.currentTime > 0.04 && startStallTimer) {
      clearTimeout(startStallTimer);
      startStallTimer = null;
    }
    if (midPlayStallTimer) {
      clearTimeout(midPlayStallTimer);
    }
    midPlayStallTimer = setTimeout(() => {
      if (envelopeState === ENVELOPE_STATE.OPENING && !splashOverlay.classList.contains("is-scene-2")) {
        triggerFallback2DOpen();
      }
    }, 1600);
  }

  function clearVideoWatchdogs() {
    if (startStallTimer) {
      clearTimeout(startStallTimer);
      startStallTimer = null;
    }
    if (midPlayStallTimer) {
      clearTimeout(midPlayStallTimer);
      midPlayStallTimer = null;
    }
    if (envelopeVideo) {
      envelopeVideo.removeEventListener("ended", onVideoEnded);
      envelopeVideo.removeEventListener("error", onVideoError);
      envelopeVideo.removeEventListener("timeupdate", onVideoTimeUpdate);
    }
  }

  function clearEnvelopeLifecycle() {
    clearVideoWatchdogs();
    [scene2Timer, scene3Timer, scene4Timer, hardMaxTimer].forEach((timerId) => {
      if (timerId) clearTimeout(timerId);
    });
    scene2Timer = null;
    scene3Timer = null;
    scene4Timer = null;
    hardMaxTimer = null;
  }

  function unlockScrolling() {
    document.documentElement.classList.remove("is-splash-locked");
    document.body.classList.remove("splash-locked");
  }

  function enterScene2() {
    if (envelopeState !== ENVELOPE_STATE.OPENING || !splashOverlay) return;
    splashOverlay.classList.remove("is-scene-1");
    splashOverlay.classList.add("is-scene-2");
    playAuspiciousTempleBell(0.05, 528);

    // Pause video gently once Ganesh Darshan backdrop has crossfaded over it
    setTimeout(() => {
      if (envelopeVideo && envelopeState === ENVELOPE_STATE.OPENING) {
        try {
          envelopeVideo.pause();
        } catch (_) {
          // Ignore pause errors
        }
      }
    }, 1100);
  }

  function enterScene3() {
    if (envelopeState !== ENVELOPE_STATE.OPENING || !splashOverlay) return;
    splashOverlay.classList.remove("is-scene-2");
    splashOverlay.classList.add("is-scene-3");
  }

  function completeEnvelopeOpening() {
    if (envelopeState === ENVELOPE_STATE.OPENED) return;
    envelopeState = ENVELOPE_STATE.OPENED;
    clearEnvelopeLifecycle();
    unlockScrolling();
    stopTempleBell();

    if (bgMusic && !bgMusic.paused) {
      rampMusicVolume(0.45, 1100);
    }

    if (heroContent) {
      setTimeout(() => {
        heroContent.classList.add("is-active");
      }, prefersReducedMotion ? 0 : 180);
    }

    if (splashOverlay) {
      splashOverlay.dataset.state = ENVELOPE_STATE.OPENED;
      splashOverlay.classList.add("is-fading");
      setTimeout(() => {
        splashOverlay.style.display = "none";
        if (splashPetalsEl) {
          splashPetalsEl.textContent = "";
        }
        if (envelopeVideo) {
          try {
            envelopeVideo.pause();
          } catch (_) {
            // Ignore pause failure on hidden video
          }
        }
      }, prefersReducedMotion ? 40 : 1180);
    }
  }

  function triggerFallback2DOpen() {
    if (envelopeState !== ENVELOPE_STATE.OPENING || fallbackTriggered) return;
    fallbackTriggered = true;
    clearVideoWatchdogs();

    if (envelopeVideo) {
      try {
        envelopeVideo.pause();
      } catch (_) {
        // Ignore pause errors
      }
    }

    if (splashStage && !prefersReducedMotion) {
      splashStage.classList.add("is-fallback-2d");
    }
  }

  function handleSplashOpen() {
    // Ignore repeated taps once OPENING or OPENED to avoid corrupting state
    if (envelopeState !== ENVELOPE_STATE.CLOSED) return;
    envelopeState = ENVELOPE_STATE.OPENING;

    if (splashOverlay) {
      splashOverlay.dataset.state = ENVELOPE_STATE.OPENING;
      splashOverlay.classList.add("is-playing", "is-scene-1");
    }

    // Trigger background music + subtle temple bell synchronously from the user's tap gesture
    startMusic(0.15);
    playAuspiciousTempleBell(0.085, 432);
    spawnSplashPetals();

    if (prefersReducedMotion) {
      enterScene3();
      scene4Timer = setTimeout(completeEnvelopeOpening, 2600);
      return;
    }

    // Cinematic 4-Scene Choreography:
    // Scene 1 (0.0s - 2.0s): Envelope opens + Golden glow + Falling marigold & rose petals
    // Scene 2 (2.0s - 4.7s): Shree Ganesh Darshan in golden palace arch + diyas + lotuses + kalash
    // Scene 3 (4.7s - 9.4s): Sanskrit Shloka & "Hershini & Vinit" Divine Blessings
    // Scene 4 (9.4s+): Smooth dissolve into main wedding invitation
    scene2Timer = setTimeout(enterScene2, 2000);
    scene3Timer = setTimeout(enterScene3, 4700);
    scene4Timer = setTimeout(completeEnvelopeOpening, 9400);
    hardMaxTimer = setTimeout(completeEnvelopeOpening, 10600);

    if (!envelopeVideo) {
      triggerFallback2DOpen();
      return;
    }

    try {
      // Safari/WebKit requires muted + playsInline properties set cleanly before play(), without pre-seek deadlock
      envelopeVideo.muted = true;
      envelopeVideo.defaultMuted = true;
      envelopeVideo.playsInline = true;

      envelopeVideo.addEventListener("ended", onVideoEnded, { once: true });
      envelopeVideo.addEventListener("error", onVideoError, { once: true });
      envelopeVideo.addEventListener("timeupdate", onVideoTimeUpdate);

      // Watchdog for iOS Low Power Mode / blocked autoplay / initial stall
      startStallTimer = setTimeout(() => {
        if (
          envelopeState === ENVELOPE_STATE.OPENING &&
          (envelopeVideo.paused || envelopeVideo.currentTime < 0.04 || envelopeVideo.readyState < 2)
        ) {
          triggerFallback2DOpen();
        }
      }, 1200);

      const playPromise = envelopeVideo.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          triggerFallback2DOpen();
        });
      }
    } catch (_) {
      triggerFallback2DOpen();
    }
  }

  if (splashOverlay) {
    splashOverlay.dataset.state = ENVELOPE_STATE.CLOSED;
    document.documentElement.classList.add("is-splash-locked");
    document.body.classList.add("splash-locked");

    splashOverlay.addEventListener("click", (e) => {
      if (skipEnvelopeBtn && skipEnvelopeBtn.contains(e.target)) return;
      handleSplashOpen();
    });

    splashOverlay.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleSplashOpen();
      }
    });

    if (skipEnvelopeBtn) {
      skipEnvelopeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (envelopeState === ENVELOPE_STATE.CLOSED) {
          startMusic(0.45);
        } else if (bgMusic && !bgMusic.paused) {
          rampMusicVolume(0.45, 400);
        }
        completeEnvelopeOpening();
      });
    }

    // Pre-buffer envelope video gently after critical page load completes
    window.addEventListener(
      "load",
      () => {
        if (
          envelopeVideo &&
          envelopeState === ENVELOPE_STATE.CLOSED &&
          !(navigator.connection && navigator.connection.saveData)
        ) {
          envelopeVideo.preload = "auto";
        }
      },
      { once: true }
    );
  } else {
    unlockScrolling();
    if (heroContent) {
      heroContent.classList.add("is-active");
    }
  }

  // =========================================
  // 3. GLOBAL FALLING PETALS (14 EDGE PETALS)
  // =========================================
  function createFallingPetals() {
    const layer = document.getElementById("petals-layer");
    if (!layer || prefersReducedMotion) return;

    const petalConfigs = [
      { left: 3, size: 14, drift: 16, dur: 11, delay: 0.2 },
      { left: 9, size: 12, drift: -14, dur: 14, delay: 2.1 },
      { left: 14, size: 16, drift: 18, dur: 12.5, delay: 4.3 },
      { left: 5, size: 13, drift: 12, dur: 15.2, delay: 5.5 },
      { left: 11, size: 15, drift: -16, dur: 10.4, delay: 1.4 },
      { left: 2, size: 11, drift: 14, dur: 13.8, delay: 3.6 },
      { left: 8, size: 14, drift: -12, dur: 9.8, delay: 0.8 },
      { left: 86, size: 15, drift: -18, dur: 11.6, delay: 0.5 },
      { left: 91, size: 12, drift: 14, dur: 14.5, delay: 2.7 },
      { left: 95, size: 16, drift: -15, dur: 10.8, delay: 4.8 },
      { left: 88, size: 13, drift: -12, dur: 13.2, delay: 1.9 },
      { left: 93, size: 14, drift: 12, dur: 15.8, delay: 3.1 },
      { left: 84, size: 11, drift: -16, dur: 12.0, delay: 5.1 },
      { left: 96, size: 13, drift: -10, dur: 9.5, delay: 1.1 }
    ];

    const svgNS = "http://www.w3.org/2000/svg";
    const templateSvg = document.createElementNS(svgNS, "svg");
    templateSvg.setAttribute("viewBox", "0 0 24 32");
    templateSvg.setAttribute("width", "100%");
    templateSvg.setAttribute("height", "100%");
    templateSvg.setAttribute("fill", "none");

    const p1 = document.createElementNS(svgNS, "path");
    p1.setAttribute("d", "M12 2 C6 7, 3 17, 12 30 C21 17, 18 7, 12 2 Z");
    p1.setAttribute("fill", "#C8195E");
    p1.setAttribute("fill-opacity", "0.75");
    p1.setAttribute("stroke", "#8B1848");
    p1.setAttribute("stroke-width", "0.7");

    const p2 = document.createElementNS(svgNS, "path");
    p2.setAttribute("d", "M12 4 C11 11, 10 19, 12 28");
    p2.setAttribute("stroke", "#8B1848");
    p2.setAttribute("stroke-width", "0.6");
    p2.setAttribute("stroke-linecap", "round");
    p2.setAttribute("opacity", "0.8");

    const p3 = document.createElementNS(svgNS, "path");
    p3.setAttribute("d", "M12 11 Q8 14 6 17");
    p3.setAttribute("stroke", "#8B1848");
    p3.setAttribute("stroke-width", "0.45");
    p3.setAttribute("stroke-linecap", "round");
    p3.setAttribute("opacity", "0.6");

    const p4 = document.createElementNS(svgNS, "path");
    p4.setAttribute("d", "M12 16 Q16 19 18 22");
    p4.setAttribute("stroke", "#8B1848");
    p4.setAttribute("stroke-width", "0.45");
    p4.setAttribute("stroke-linecap", "round");
    p4.setAttribute("opacity", "0.6");

    templateSvg.append(p1, p2, p3, p4);

    const fragment = document.createDocumentFragment();
    petalConfigs.forEach((cfg) => {
      const wrap = document.createElement("div");
      wrap.className = "petal";
      wrap.style.left = `${cfg.left}%`;
      wrap.style.width = `${cfg.size}px`;
      wrap.style.height = `${Math.round(cfg.size * 1.35)}px`;
      wrap.style.setProperty("--drift", `${cfg.drift}px`);
      wrap.style.setProperty("--dur", `${cfg.dur}s`);
      wrap.style.setProperty("--delay", `${cfg.delay}s`);
      wrap.appendChild(templateSvg.cloneNode(true));
      fragment.appendChild(wrap);
    });
    layer.appendChild(fragment);
  }

  // =========================================
  // 4. SMOOTH SCROLL BUTTONS & ANCHOR LINKS
  // =========================================
  function smoothScrollToTarget(selector) {
    const target = selector ? document.querySelector(selector) : null;
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start"
      });
    }
  }

  document.querySelectorAll("[data-scroll-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      smoothScrollToTarget(btn.getAttribute("data-scroll-target"));
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href && href.length > 1) {
        e.preventDefault();
        smoothScrollToTarget(href);
      }
    });
  });

  // =========================================
  // 5. WELCOME SCROLL PULL-DOWN INTERACTION
  // =========================================
  const pullTrigger = document.getElementById("scroll-pull-trigger");
  const parchmentScroll = document.getElementById("parchment-scroll");
  let scrollOpened = false;

  if (pullTrigger && parchmentScroll) {
    let dragStartY = null;

    function cleanupDragListeners() {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      dragStartY = null;
    }

    function openWelcomeScroll() {
      if (scrollOpened) return;
      scrollOpened = true;
      cleanupDragListeners();
      pullTrigger.style.transform = "";
      pullTrigger.classList.add("is-hidden");
      pullTrigger.setAttribute("aria-expanded", "true");
      parchmentScroll.classList.add("is-open");
    }

    function onPointerMove(e) {
      if (dragStartY === null || scrollOpened) return;
      const dy = Math.max(0, Math.min(90, e.clientY - dragStartY));
      pullTrigger.style.transform = `translate(-50%, ${dy}px)`;
      if (dy > 42) {
        openWelcomeScroll();
      }
    }

    function onPointerEnd() {
      cleanupDragListeners();
      if (!scrollOpened) {
        pullTrigger.style.transform = "";
      }
    }

    pullTrigger.addEventListener("click", openWelcomeScroll);
    pullTrigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openWelcomeScroll();
      }
    });

    pullTrigger.addEventListener("pointerdown", (e) => {
      if (scrollOpened) return;
      dragStartY = e.clientY;
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerup", onPointerEnd, { passive: true });
      window.addEventListener("pointercancel", onPointerEnd, { passive: true });
    });
  }

  // =========================================
  // 6. VENUE QR CODE SVG (MAGENTA PATTERN)
  // =========================================
  // =========================================
  // 7. FEBRUARY 2027 CALENDAR GRID & POINTER
  // =========================================
  function buildCalendar() {
    const container = document.getElementById("calendar-days");
    if (!container) return;

    container.textContent = "";

    // February 1, 2027 is a Monday (1 offset) and has 28 days
    const totalDays = 28;
    const targetDay = 15;
    const ns = "http://www.w3.org/2000/svg";

    const offset = new Date(2027, 1, 1).getDay();
    for (let i = 0; i < offset; i++) {
      const blank = document.createElement("div");
      blank.className = "cal-day";
      blank.setAttribute("aria-hidden", "true");
      container.appendChild(blank);
    }

    for (let day = 1; day <= totalDays; day++) {
      const cell = document.createElement("div");
      cell.className = "cal-day";
      cell.dataset.day = String(day);

      if (day === targetDay) {
        cell.classList.add("is-target");
        cell.id = "cal-target-day";

        const wrap = document.createElement("div");
        wrap.className = "cal-target-wrap";

        const svg = document.createElementNS(ns, "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("class", "cal-heart-svg");

        const path = document.createElementNS(ns, "path");
        path.setAttribute(
          "d",
          "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        );
        path.setAttribute("class", "cal-heart-path");
        svg.appendChild(path);

        const span = document.createElement("span");
        span.className = "cal-target-num";
        span.textContent = formatNumberForLang(day);
        wrap.append(svg, span);
        cell.appendChild(wrap);
      } else {
        cell.textContent = formatNumberForLang(day);
      }
      container.appendChild(cell);
    }
  }

  function updateCalendarLanguage(lang = currentLang) {
    const t = TRANSLATIONS[lang];
    const weekdaysEl = document.getElementById("calendar-weekdays");
    if (weekdaysEl && t.calendarWeekdays) {
      const spans = weekdaysEl.querySelectorAll("span");
      spans.forEach((span, idx) => {
        if (t.calendarWeekdays[idx]) {
          span.textContent = t.calendarWeekdays[idx];
        }
      });
    }

    document.querySelectorAll("#calendar-days .cal-day[data-day]").forEach((cell) => {
      const day = cell.dataset.day;
      const formatted = formatNumberForLang(day, lang);
      const targetNum = cell.querySelector(".cal-target-num");
      if (targetNum) {
        targetNum.textContent = formatted;
      } else {
        cell.textContent = formatted;
      }
    });
  }

  function positionCalendarArrow() {
    const box = document.getElementById("calendar-grid-box");
    const target = document.getElementById("cal-target-day");
    const pathEl = document.getElementById("calendar-arrow-path");
    const pointerImg = document.getElementById("calendar-pointer-img");
    if (!box || !target || !pathEl || !pointerImg) return;

    const bRect = box.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    const startX = bRect.width * 0.56;
    const startY = 30;
    const endX = tRect.left - bRect.left + tRect.width / 2 - 14;
    const endY = tRect.top - bRect.top + tRect.height / 2 - 14;

    const ctrlX = bRect.width * 0.64;
    const ctrlY = (startY + endY) * 0.52;

    pathEl.setAttribute("d", `M ${startX} ${startY} Q ${ctrlX} ${ctrlY} ${endX} ${endY}`);
    pointerImg.style.left = `${startX - 16}px`;
    pointerImg.style.top = `${startY - 12}px`;

    const calCard = document.getElementById("calendar-card");
    if (calCard && calCard.classList.contains("is-visible")) {
      pointerImg.style.opacity = "1";
      pointerImg.style.transform = `translate(${endX - startX}px, ${endY - startY}px) rotate(12deg)`;
    }
  }

  // =========================================
  // 8. INTERSECTION OBSERVER SCROLL REVEALS & VIEWPORT PAUSING
  // =========================================
  function setupScrollReveals() {
    const items = document.querySelectorAll(
      ".reveal-on-scroll, .reveal-polaroid, #calendar-card"
    );

    if (typeof IntersectionObserver !== "function" || prefersReducedMotion) {
      items.forEach((item) => item.classList.add("is-visible"));
      positionCalendarArrow();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
            if (entry.target.id === "calendar-card") {
              setTimeout(positionCalendarArrow, 120);
            }
          }
        });
      },
      { threshold: 0.04, rootMargin: "80px 0px" }
    );

    items.forEach((item) => observer.observe(item));

    let resizeRaf = null;
    let lastWidth = window.innerWidth;
    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth === lastWidth) return;
        lastWidth = window.innerWidth;
        if (resizeRaf) return;
        resizeRaf = requestAnimationFrame(() => {
          resizeRaf = null;
          positionCalendarArrow();
        });
      },
      { passive: true }
    );
  }

  function setupViewportAnimationPausing() {
    const sections = document.querySelectorAll("section");
    if (typeof IntersectionObserver === "function" && !prefersReducedMotion) {
      const viewObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle("is-in-view", entry.isIntersecting);
          });
        },
        { rootMargin: "150px 0px" }
      );
      sections.forEach((sec) => viewObserver.observe(sec));
    } else {
      sections.forEach((sec) => sec.classList.add("is-in-view"));
    }

    document.addEventListener("visibilitychange", () => {
      document.body.classList.toggle("page-hidden", document.hidden);
      if (!document.hidden && updateCountdownFn) {
        updateCountdownFn();
      }
    });
  }

  // =========================================
  // 10. LIVE COUNTDOWN TIMER (30s CADENCE, HOUR PRECISION)
  // =========================================
  let updateCountdownFn = null;

  function startCountdown() {
    const units = ['months','weeks','days','hours'];
    const els = units.map(x => document.getElementById('cd-' + x));
    if (els.some(x => !x)) return;
    function update() {
      const now = Date.now(), target = WEDDING_TARGET_DATE.getTime();
      let months = 0, cursor = target;
      while (cursor > now) {
        const prev = new Date(cursor);
        prev.setUTCMonth(prev.getUTCMonth() - 1);
        if (prev.getTime() < now) break;
        cursor = prev.getTime(); months++;
      }
      const hours = Math.max(0, Math.floor((cursor - now) / 3600000));
      const values = [months, Math.floor(hours / 168), Math.floor(hours / 24) % 7, hours % 24];
      els.forEach((el,i) => {
        const padded = String(values[i]).padStart(2, '0');
        el.textContent = formatNumberForLang(padded);
      });
    }
    updateCountdownFn = update;
    update();
    setInterval(() => {
      if (!document.hidden) update();
    }, 30000);
  }

  // =========================================
  // 11. FOOTER SHARE BUTTON
  // =========================================
  function setupShare() {
    const shareBtn = document.getElementById("share-invite-btn");
    const feedback = document.getElementById("share-feedback");
    if (!shareBtn || !feedback) return;

    shareBtn.addEventListener("click", async () => {
      const t = TRANSLATIONS[currentLang];
      const shareData = {
        title: t.shareDialogTitle,
        text: t.shareDialogText,
        url: window.location.href
      };
      try {
        if (navigator.share) {
          await navigator.share(shareData);
        } else if (navigator.clipboard) {
          await navigator.clipboard.writeText(window.location.href);
          feedback.textContent = t.shareCopied;
          setTimeout(() => {
            feedback.textContent = "";
          }, 2400);
        }
      } catch (_) {
        // User dismissed share dialog
      }
    });
  }

  // =========================================
  // 12. LANGUAGE APPLICATION & TOGGLE
  // =========================================
  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    const t = TRANSLATIONS[lang];

    document.documentElement.lang = lang;
    document.title = t.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key] !== undefined) {
        el.textContent = t[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (t[key] !== undefined) {
        el.innerHTML = t[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (t[key] !== undefined) {
        el.setAttribute("aria-label", t[key]);
      }
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      if (t[key] !== undefined) {
        el.setAttribute("title", t[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (t[key] !== undefined) {
        el.setAttribute("alt", t[key]);
      }
    });

    document.querySelectorAll("[data-i18n-name]").forEach((el) => {
      const key = el.getAttribute("data-i18n-name");
      if (t[key] !== undefined) {
        el.setAttribute("data-stagger-name", t[key]);
        el.setAttribute("aria-label", t[key]);
      }
    });
    prepareStaggeredNames(lang);

    updateCalendarLanguage(lang);
    positionCalendarArrow();

    if (updateCountdownFn) {
      updateCountdownFn();
    }

    const currentLabelEl = document.getElementById("lang-current-label");
    if (currentLabelEl && LANG_LABELS[lang]) {
      currentLabelEl.textContent = LANG_LABELS[lang];
    }

    document.querySelectorAll("#lang-menu .lang-option").forEach((btn) => {
      const isSelected = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-checked", String(isSelected));
    });
  }

  function setupLanguageToggle() {
    const switcher = document.getElementById("lang-switcher");
    const trigger = document.getElementById("lang-trigger");
    const menu = document.getElementById("lang-menu");
    if (!switcher || !trigger || !menu) return;

    function setMenuOpen(open) {
      switcher.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));
    }

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      setMenuOpen(!switcher.classList.contains("is-open"));
    });

    menu.addEventListener("click", (e) => {
      const btn = e.target.closest(".lang-option[data-lang]");
      if (!btn) return;
      const selectedLang = btn.getAttribute("data-lang");
      if (selectedLang && selectedLang !== currentLang) {
        applyLanguage(selectedLang);
      }
      setMenuOpen(false);
    });

    document.addEventListener("click", (e) => {
      if (!switcher.contains(e.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && switcher.classList.contains("is-open")) {
        setMenuOpen(false);
        trigger.focus();
      }
    });
  }

  // =========================================
  // INITIALIZE ALL MODULES
  // =========================================
  createFallingPetals();
  buildCalendar();
  setupScrollReveals();
  setupViewportAnimationPausing();

  startCountdown();
  setupShare();
  setupLanguageToggle();
  applyLanguage("gu");
})();
