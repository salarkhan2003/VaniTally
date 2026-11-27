import type { CriticalField, DealDraft, SpeechLang } from '../../shared/ledgerTypes.ts';

export interface UiCopy {
  // Navigation & Global
  navVoiceDesk: string;
  navActiveDeal: string;
  navWhatsAppPatti: string;
  navMandiLedger: string;
  navAbout: string;
  navLedgerDesk: string;
  openDesk: string;
  resetDemo: string;
  resetting: string;
  interfaceLanguageLabel: string;
  howItWorksLink: string;
  mobileTabVoice: string;
  mobileTabPatti: string;
  mobileTabLedger: string;
  mobileTabAbout: string;

  // Workspace Header
  deskTitle: string;
  deskSubtitle: string;

  // Summary Strip
  kpiTotalVolume: string;
  kpiCashCollected: string;
  kpiPendingUdhaar: string;
  kpiCommission: string;
  kpiDealSingular: string;
  kpiDealPlural: string;
  kpiConfirmedSuffix: string;
  kpiCashSub: string;
  kpiUdhaarPendingSub: string;
  kpiUdhaarSettledSub: string;
  kpiCommissionSub: string;

  // Voice Console
  voiceTitle: string;
  voiceSubtitle: string;
  voiceLangAria: string;
  pushToTalk: string;
  listeningStop: string;
  transcriptPlaceholder: string;
  parseBtn: string;
  speechUnsupportedHint: string;
  micDeniedError: string;
  micNoSpeechError: string;
  micGenericError: string;
  micStartFailedError: string;
  coreSamplesHeading: string;
  regionalSamplesHeading: string;
  selectedLabel: string;
  sampleHinglishLabel: string;
  sampleTeluguLabel: string;
  sampleMissingRateLabel: string;
  sampleInlineEditLabel: string;
  sampleHintGuardrail: string;
  sampleHintUpdatesRate: string;

  // Feedback Messages
  feedbackInlineUpdate: string;
  feedbackPartialDeal: string;
  feedbackParsedClean: string;
  feedbackSavedPrefix: string;
  feedbackSavedSuffix: string;
  feedbackDemoRestored: string;

  // Deal Inspector
  inspectorTitle: string;
  inspectorSubtitle: string;
  clearBtn: string;
  clarificationTitle: string;
  speakPromptBtn: string;
  preparingShort: string;
  preparingVoice: string;
  partyNameLabel: string;
  partyNamePlaceholder: string;
  requiredTag: string;
  partyRoleLabel: string;
  roleKisanLabel: string;
  roleBuyerLabel: string;
  qtyUnitLabel: string;
  qtyPlaceholder: string;
  commodityLabel: string;
  commodityPlaceholder: string;
  ratePerLabel: string;
  missingRateTag: string;
  commissionLabel: string;
  cashPaidLabel: string;
  grossAmountLabel: string;
  commissionShortLabel: string;
  netPayableLabel: string;
  baakiUdhaarLabel: string;
  readBackBtn: string;
  stopVoiceBtn: string;
  savingEntryBtn: string;
  resolveFieldsBtn: string;
  confirmSaveBtn: string;

  // Patti Preview
  pattiTitle: string;
  pattiSavedSlipPrefix: string;
  pattiActiveDraftPrefix: string;
  pattiActiveDraftDefault: string;
  backToDraftBtn: string;
  copyPattiBtn: string;
  copiedPattiBtn: string;
  shareWhatsAppBtn: string;
  readPattiBtn: string;
  clipboardBlockedError: string;

  // Ledger List
  ledgerTitle: string;
  ledgerPersistedPrefix: string;
  recordSingular: string;
  recordPlural: string;
  filterAll: string;
  filterUdhaar: string;
  filterSettled: string;
  downloadCsvBtn: string;
  searchPlaceholder: string;
  noMatchesTitle: string;
  noMatchesEmptyHint: string;
  noMatchesFilterHint: string;
  netPrefix: string;
  baakiUdhaarPrefix: string;
  paidPrefix: string;
  settledLabel: string;
  cashPaidPrefix: string;
  pattiBtn: string;
  settleUdhaarBtn: string;

  // Clarification templates
  fieldPartyName: string;
  fieldQuantity: string;
  fieldRatePer: string;
  clarificationMissingPrefix: string;
  clarificationPaused: string;
  clarificationRateHint: string;
  clarificationQtyHint: string;
  clarificationPartyHint: string;
  clarificationMultiHint: string;

  // About Page
  aboutKicker: string;
  aboutHeroTitle: string;
  aboutHeroBody: string;
  aboutHighlight1Title: string;
  aboutHighlight1Body: string;
  aboutHighlight2Title: string;
  aboutHighlight2Body: string;
  aboutHighlight3Title: string;
  aboutHighlight3Body: string;
  aboutChallengeKicker: string;
  aboutChallengeTitle: string;
  aboutChallengePoints: [string, string, string];
  aboutSolutionKicker: string;
  aboutSolutionTitle: string;
  aboutSolutionPoints: [string, string, string];
  aboutStepsKicker: string;
  aboutStepsTitle: string;
  aboutSteps: [
    { title: string; body: string },
    { title: string; body: string },
    { title: string; body: string },
    { title: string; body: string },
  ];
  aboutLangTitle: string;
  aboutLangSubtitle: string;
  aboutGlossaryTitle: string;
  aboutGlossarySubtitle: string;
  aboutGlossary: [
    { term: string; meaning: string },
    { term: string; meaning: string },
    { term: string; meaning: string },
    { term: string; meaning: string },
  ];
  aboutFooterPrompt: string;
  backToDeskBtn: string;
}

export const UI_TRANSLATIONS: Record<SpeechLang, UiCopy> = {
  'en-IN': {
    navVoiceDesk: 'Voice Desk',
    navActiveDeal: 'Active Deal',
    navWhatsAppPatti: 'WhatsApp Patti',
    navMandiLedger: 'Mandi Ledger',
    navAbout: 'About',
    navLedgerDesk: 'Ledger Desk',
    openDesk: 'Open Desk',
    resetDemo: 'Reset Demo',
    resetting: 'Resetting...',
    interfaceLanguageLabel: 'App Language',
    howItWorksLink: 'How VaniTally works',
    mobileTabVoice: 'Voice',
    mobileTabPatti: 'Patti',
    mobileTabLedger: 'Ledger',
    mobileTabAbout: 'About',

    deskTitle: 'Mandi Voice Ledger & Patti Desk',
    deskSubtitle:
      'Hands-free vernacular trade capture for Arhatiyas — Hindi, Telugu, Kannada, Tamil, Malayalam, Gujarati, Marathi & English.',

    kpiTotalVolume: 'Total Mandi Volume',
    kpiCashCollected: 'Cash Collected',
    kpiPendingUdhaar: 'Pending Udhaar',
    kpiCommission: 'Arhat Commission',
    kpiDealSingular: 'deal',
    kpiDealPlural: 'deals',
    kpiConfirmedSuffix: 'confirmed',
    kpiCashSub: 'Nagad settled at counter',
    kpiUdhaarPendingSub: 'Baaki payable across deals',
    kpiUdhaarSettledSub: 'All accounts settled',
    kpiCommissionSub: 'Mandi agent fee accrued',

    voiceTitle: 'Vernacular Voice Capture',
    voiceSubtitle: 'Select your Mandi language and speak a transaction or inline edit.',
    voiceLangAria: 'Speech recognition language',
    pushToTalk: 'Push to Talk',
    listeningStop: 'Listening — Stop',
    transcriptPlaceholder: 'Or type / paste Mandi utterance...',
    parseBtn: 'Parse',
    speechUnsupportedHint:
      'Web Speech API is not supported in this browser; use the input bar or sample buttons below.',
    micDeniedError:
      'Microphone permission denied. Allow mic access or test instantly with the sample utterances below.',
    micNoSpeechError: 'No speech detected. Tap the mic and speak clearly.',
    micGenericError: 'Voice capture error. You can type or use sample deals below.',
    micStartFailedError:
      'Could not start microphone. Please use Chrome/Edge or test with sample buttons.',
    coreSamplesHeading: 'Core Test Utterances (No Mic Needed)',
    regionalSamplesHeading: 'Regional Mandi Samples (Tap to Test)',
    selectedLabel: 'Selected',
    sampleHinglishLabel: 'Hinglish Deal',
    sampleTeluguLabel: 'Telugu-English Deal',
    sampleMissingRateLabel: 'Missing Rate Deal',
    sampleInlineEditLabel: 'Inline Correction',
    sampleHintGuardrail: 'Guardrail test',
    sampleHintUpdatesRate: 'Updates rate',

    feedbackInlineUpdate: 'Inline update applied without clearing existing fields.',
    feedbackPartialDeal: 'Partial deal captured — missing critical fields highlighted in amber.',
    feedbackParsedClean: 'Deal parsed cleanly. Review totals or confirm to save.',
    feedbackSavedPrefix: 'Saved',
    feedbackSavedSuffix: 'WhatsApp Patti is ready to copy.',
    feedbackDemoRestored: 'Demo Mandi ledger restored to sample entries.',

    inspectorTitle: 'Active Deal Inspector',
    inspectorSubtitle:
      'Tap any field below to edit directly, or speak a correction like "Rate 1150 kar do".',
    clearBtn: 'Clear',
    clarificationTitle: 'Clarification Required — Saving Paused',
    speakPromptBtn: 'Speak Prompt',
    preparingShort: 'Preparing...',
    preparingVoice: 'Preparing Voice...',
    partyNameLabel: 'Party Name',
    partyNamePlaceholder: 'e.g., Suresh',
    requiredTag: 'Required',
    partyRoleLabel: 'Party Role',
    roleKisanLabel: 'Kisan / Rythu',
    roleBuyerLabel: 'Buyer / Vyapari',
    qtyUnitLabel: 'Quantity & Unit',
    qtyPlaceholder: 'Qty',
    commodityLabel: 'Commodity',
    commodityPlaceholder: 'pyaz, mirchi, tamatar...',
    ratePerLabel: 'Rate per',
    missingRateTag: 'Missing Rate',
    commissionLabel: 'Commission (%)',
    cashPaidLabel: 'Cash Paid (₹)',
    grossAmountLabel: 'Gross Amount',
    commissionShortLabel: 'Commission',
    netPayableLabel: 'Net Payable',
    baakiUdhaarLabel: 'Baaki Udhaar',
    readBackBtn: 'Read Back',
    stopVoiceBtn: 'Stop Voice',
    savingEntryBtn: 'Saving Entry...',
    resolveFieldsBtn: 'Resolve Highlighted Fields to Save',
    confirmSaveBtn: 'Confirm & Save to Ledger',

    pattiTitle: 'WhatsApp Patti Preview',
    pattiSavedSlipPrefix: 'Saved Slip',
    pattiActiveDraftPrefix: 'Active Draft',
    pattiActiveDraftDefault: 'Active Draft Preview',
    backToDraftBtn: 'Back to Draft',
    copyPattiBtn: 'Copy WhatsApp Patti',
    copiedPattiBtn: 'Copied WhatsApp Patti',
    shareWhatsAppBtn: 'Share on WhatsApp',
    readPattiBtn: 'Read Patti',
    clipboardBlockedError: 'Clipboard blocked by browser. Select and copy text manually.',

    ledgerTitle: 'Confirmed Mandi Ledger',
    ledgerPersistedPrefix: 'Persisted locally across sessions',
    recordSingular: 'record',
    recordPlural: 'records',
    filterAll: 'All',
    filterUdhaar: 'Udhaar Pending',
    filterSettled: 'Settled',
    downloadCsvBtn: 'Download CSV',
    searchPlaceholder: 'Search party, commodity, or slip (e.g., Rameshwar, mirchi, VT-101)...',
    noMatchesTitle: 'No matching Mandi transactions found.',
    noMatchesEmptyHint: 'Speak or tap a sample utterance on the left to record your first deal.',
    noMatchesFilterHint: 'Clear your search or switch the filter tab to view other entries.',
    netPrefix: 'Net',
    baakiUdhaarPrefix: 'Baaki Udhaar',
    paidPrefix: 'Paid',
    settledLabel: 'Settled',
    cashPaidPrefix: 'Cash Paid',
    pattiBtn: 'Patti',
    settleUdhaarBtn: 'Settle Udhaar',

    fieldPartyName: 'Party / Kisan Name',
    fieldQuantity: 'Quantity',
    fieldRatePer: 'Rate per',
    clarificationMissingPrefix: 'Missing',
    clarificationPaused: 'Saving is paused until resolved.',
    clarificationRateHint: 'Speak e.g. "Rate 850 kar do" or enter the rate below.',
    clarificationQtyHint: 'Speak the quantity or tap Quantity below.',
    clarificationPartyHint: 'Speak e.g. "Ramesh kisan" or type the party name below.',
    clarificationMultiHint: 'Speak the missing details or edit the highlighted amber fields below before saving.',

    aboutKicker: 'About VaniTally · Vernacular Voice Mandi Ledger',
    aboutHeroTitle: 'Hands-free voice bookkeeping built for Indian agricultural Mandis',
    aboutHeroBody:
      'VaniTally turns everyday spoken wholesale trades into accurate digital bills and WhatsApp settlement slips (Pattis) in seconds. Instead of writing paper slips in noisy auction yards and tallying cash and credit by hand, commission agents and clerks can simply speak in their own language and confirm.',
    aboutHighlight1Title: '8 Indian Languages',
    aboutHighlight1Body:
      'Understands mixed regional speech and native scripts across Hindi, Telugu, Kannada, Tamil, Malayalam, Gujarati, Marathi, and Indian English.',
    aboutHighlight2Title: 'Natural Voice Confirmation',
    aboutHighlight2Body:
      'Reads back the final payable amount and Udhaar balance in a clear human voice so both sides can verify without staring at a screen.',
    aboutHighlight3Title: 'Exact Math, Zero Guesswork',
    aboutHighlight3Body:
      'All rupee totals, commission percentages, and Udhaar balances are calculated deterministically and blocked from saving if a required number is missing.',
    aboutChallengeKicker: 'The Everyday Challenge',
    aboutChallengeTitle: 'Why traditional Mandi bookkeeping breaks down',
    aboutChallengePoints: [
      'Auction floors move fast—typing into complex accounting forms is impractical while weighing sacks.',
      'Handwritten paper slips get smudged, lost, or cause disputes over commission percentages and cash advances.',
      'Tracking pending Udhaar across dozens of farmers and buyers takes hours of manual recounting at night.',
    ],
    aboutSolutionKicker: 'How VaniTally Solves It',
    aboutSolutionTitle: 'Built around how Mandi agents actually speak',
    aboutSolutionPoints: [
      'Speak a complete deal in one breath—including regional words like bora, basta, kanda, eerulli, bhav, or dalali.',
      'Make quick voice fixes (like "Rate 1150 kar do") without wiping out the rest of the entry.',
      'Generate a crisp WhatsApp Patti receipt instantly and keep running daily totals for Volume, Cash, Udhaar, and Commission.',
    ],
    aboutStepsKicker: 'Step-by-Step Guide',
    aboutStepsTitle: 'How a deal goes from voice to WhatsApp Patti',
    aboutSteps: [
      {
        title: 'Speak or Tap a Deal',
        body: 'Choose your local language and speak the transaction naturally—farmer or buyer name, bags or crates, crop, rate, commission, and cash paid. No microphone? Tap any sample utterance or type directly.',
      },
      {
        title: 'Automatic Safety Check & Quick Edits',
        body: 'If a key detail like the per-bag rate is missing, VaniTally pauses saving and highlights the field in amber. Just say "Rate 1150 kar do" or tap the field to update it without clearing the rest of the deal.',
      },
      {
        title: 'Clear Human Voice Read-Back',
        body: 'Hear the gross total, commission deduction, net payable, cash paid, and remaining Udhaar read back aloud in a natural human voice so both the agent and farmer can confirm hands-free.',
      },
      {
        title: 'Save, Share WhatsApp Patti & Track Udhaar',
        body: 'Confirm to store the slip permanently in the Mandi ledger. Copy or send the formatted WhatsApp Patti immediately, mark pending Udhaar as settled later with one tap, or export the day’s records as CSV.',
      },
    ],
    aboutLangTitle: 'Supported Languages & Sample Phrases',
    aboutLangSubtitle:
      'Works with both Romanized speech (Hinglish, Tanglish, Tenglish) and native Indian scripts.',
    aboutGlossaryTitle: 'Mandi Terms Made Simple',
    aboutGlossarySubtitle:
      'New to Indian agricultural wholesale markets? Here is what the key words inside the app mean.',
    aboutGlossary: [
      {
        term: 'Mandi',
        meaning:
          'A wholesale agricultural market yard where farmers bring crops like onion, chilli, tomato, potato, paddy, and turmeric for auction and bulk trade.',
      },
      {
        term: 'Arhatiya (Commission Agent)',
        meaning:
          'The licensed market intermediary who facilitates sales between farmers and wholesale buyers, calculates deductions, and issues settlement slips.',
      },
      {
        term: 'Patti (Settlement Slip)',
        meaning:
          'The itemized receipt showing quantity, rate, gross value, Arhat commission, net amount payable, cash handed over, and any remaining balance.',
      },
      {
        term: 'Udhaar / Baaki (Pending Credit)',
        meaning:
          'The unpaid balance left after deducting the cash paid at the counter from the net payable amount—tracked automatically until settled.',
      },
    ],
    aboutFooterPrompt:
      'Ready to test it yourself? Try any 1-tap sample deal or speak into the Voice Desk.',
    backToDeskBtn: 'Back to Ledger Desk',
  },

  'hi-IN': {
    navVoiceDesk: 'वॉइस डेस्क',
    navActiveDeal: 'सक्रिय सौदा',
    navWhatsAppPatti: 'व्हाट्सएप पट्टी',
    navMandiLedger: 'मंडी खाता',
    navAbout: 'जानकारी',
    navLedgerDesk: 'मंडी डेस्क',
    openDesk: 'डेस्क खोलें',
    resetDemo: 'डेमो रीसेट',
    resetting: 'रीसेट हो रहा है...',
    interfaceLanguageLabel: 'ऐप भाषा',
    howItWorksLink: 'VaniTally कैसे काम करता है',
    mobileTabVoice: 'आवाज़',
    mobileTabPatti: 'पट्टी',
    mobileTabLedger: 'खाता',
    mobileTabAbout: 'जानकारी',

    deskTitle: 'मंडी वॉइस खाता और पट्टी डेस्क',
    deskSubtitle:
      'आढ़तियों के लिए हैंड्स-फ्री बोलकर हिसाब — हिन्दी, तेलुगु, कन्नड़, तमिल, मलयालम, गुजराती, मराठी और अंग्रेज़ी।',

    kpiTotalVolume: 'कुल मंडी व्यापार',
    kpiCashCollected: 'नगद वसूली',
    kpiPendingUdhaar: 'बाकी उधार',
    kpiCommission: 'आढ़त कमीशन',
    kpiDealSingular: 'सौदा',
    kpiDealPlural: 'सौदे',
    kpiConfirmedSuffix: 'दर्ज',
    kpiCashSub: 'काउंटर पर नगद जमा',
    kpiUdhaarPendingSub: 'सौदों पर बकाया राशि',
    kpiUdhaarSettledSub: 'सभी खाते चुकता',
    kpiCommissionSub: 'कुल आढ़त शुल्क',

    voiceTitle: 'बोलकर सौदा दर्ज करें',
    voiceSubtitle: 'अपनी मंडी भाषा चुनें और सौदा या बदलाव बोलें।',
    voiceLangAria: 'वॉइस भाषा चुनें',
    pushToTalk: 'बोलने के लिए दबाएं',
    listeningStop: 'सुन रहा है — रोकें',
    transcriptPlaceholder: 'या यहाँ मंडी सौदा लिखें / पेस्ट करें...',
    parseBtn: 'समझें',
    speechUnsupportedHint:
      'इस ब्राउज़र में माइक उपलब्ध नहीं है; नीचे टाइप करें या सैंपल बटन दबाएं।',
    micDeniedError:
      'माइक की अनुमति नहीं मिली। माइक चालू करें या नीचे दिए सैंपल सौदों से तुरंत टेस्ट करें।',
    micNoSpeechError: 'कोई आवाज़ नहीं सुनी गई। माइक दबाएं और स्पष्ट बोलें।',
    micGenericError: 'वॉइस त्रुटि। आप टाइप कर सकते हैं या नीचे सैंपल सौदे चुनें।',
    micStartFailedError: 'माइक शुरू नहीं हो सका। कृपया Chrome/Edge या सैंपल बटन का उपयोग करें।',
    coreSamplesHeading: 'मुख्य टेस्ट सौदे (बिना माइक के)',
    regionalSamplesHeading: 'क्षेत्रीय मंडी सैंपल (टैप करें)',
    selectedLabel: 'चयनित',
    sampleHinglishLabel: 'हिंग्लिश सौदा',
    sampleTeluguLabel: 'तेलुगु-अंग्रेज़ी सौदा',
    sampleMissingRateLabel: 'बिना भाव सौदा',
    sampleInlineEditLabel: 'तुरंत सुधार',
    sampleHintGuardrail: 'सुरक्षा जाँच',
    sampleHintUpdatesRate: 'भाव बदलेगा',

    feedbackInlineUpdate: 'पुराने विवरण मिटाए बिना केवल नया बदलाव अपडेट किया गया।',
    feedbackPartialDeal: 'अधूरा सौदा दर्ज — छूटे हुए ज़रूरी बॉक्स नारंगी रंग में दिखाए गए हैं।',
    feedbackParsedClean: 'सौदा सही से पढ़ा गया। कुल जाँचें और खाते में सेव करें।',
    feedbackSavedPrefix: 'सेव हुआ',
    feedbackSavedSuffix: 'व्हाट्सएप पट्टी कॉपी करने के लिए तैयार है।',
    feedbackDemoRestored: 'डेमो मंडी खाता सैंपल एंट्री के साथ रीसेट हो गया।',

    inspectorTitle: 'सक्रिय सौदा जाँच',
    inspectorSubtitle:
      'किसी भी बॉक्स पर टैप कर बदलें, या बोलें जैसे "Rate 1150 kar do"।',
    clearBtn: 'साफ़ करें',
    clarificationTitle: 'जानकारी अधूरी — सेव करना रोका गया',
    speakPromptBtn: 'सवाल सुनें',
    preparingShort: 'तैयार हो रहा...',
    preparingVoice: 'आवाज़ तैयार हो रही...',
    partyNameLabel: 'पार्टी / किसान नाम',
    partyNamePlaceholder: 'जैसे, सुरेश',
    requiredTag: 'ज़रूरी',
    partyRoleLabel: 'पार्टी प्रकार',
    roleKisanLabel: 'किसान / रैतु',
    roleBuyerLabel: 'खरीदार / व्यापारी',
    qtyUnitLabel: 'मात्रा और इकाई',
    qtyPlaceholder: 'मात्रा',
    commodityLabel: 'फसल / जिंस',
    commodityPlaceholder: 'प्याज, मिर्ची, टमाटर...',
    ratePerLabel: 'भाव प्रति',
    missingRateTag: 'भाव नहीं है',
    commissionLabel: 'कमीशन (%)',
    cashPaidLabel: 'नगद दिया (₹)',
    grossAmountLabel: 'कुल रकम',
    commissionShortLabel: 'कमीशन',
    netPayableLabel: 'शुद्ध देय',
    baakiUdhaarLabel: 'बाकी उधार',
    readBackBtn: 'सुनकर जाँचें',
    stopVoiceBtn: 'आवाज़ रोकें',
    savingEntryBtn: 'सेव हो रहा है...',
    resolveFieldsBtn: 'सेव करने के लिए अधूरे बॉक्स भरें',
    confirmSaveBtn: 'पक्का करें और खाते में सेव करें',

    pattiTitle: 'व्हाट्सएप पट्टी प्रीव्यू',
    pattiSavedSlipPrefix: 'सेव पर्ची',
    pattiActiveDraftPrefix: 'सक्रिय ड्राफ्ट',
    pattiActiveDraftDefault: 'सक्रिय ड्राफ्ट प्रीव्यू',
    backToDraftBtn: 'ड्राफ्ट पर लौटें',
    copyPattiBtn: 'व्हाट्सएप पट्टी कॉपी करें',
    copiedPattiBtn: 'पट्टी कॉपी हो गई',
    shareWhatsAppBtn: 'व्हाट्सएप पर भेजें',
    readPattiBtn: 'पट्टी सुनें',
    clipboardBlockedError: 'ब्राउज़र ने कॉपी रोका है। कृपया टेक्स्ट चुनकर कॉपी करें।',

    ledgerTitle: 'पक्का मंडी खाता',
    ledgerPersistedPrefix: 'लोकल स्टोरेज में सुरक्षित',
    recordSingular: 'एंट्री',
    recordPlural: 'एंट्रियाँ',
    filterAll: 'सभी',
    filterUdhaar: 'उधार बाकी',
    filterSettled: 'चुकता',
    downloadCsvBtn: 'CSV डाउनलोड',
    searchPlaceholder: 'पार्टी, फसल या पर्ची नंबर खोजें (जैसे, Rameshwar, mirchi, VT-101)...',
    noMatchesTitle: 'कोई मिलता-जुलता मंडी सौदा नहीं मिला।',
    noMatchesEmptyHint: 'पहला सौदा दर्ज करने के लिए बोलें या सैंपल बटन दबाएं।',
    noMatchesFilterHint: 'अन्य सौदे देखने के लिए खोज हटाएं या फ़िल्टर बदलें।',
    netPrefix: 'शुद्ध',
    baakiUdhaarPrefix: 'बाकी उधार',
    paidPrefix: 'जमा',
    settledLabel: 'चुकता',
    cashPaidPrefix: 'नगद जमा',
    pattiBtn: 'पट्टी',
    settleUdhaarBtn: 'उधार चुकता करें',

    fieldPartyName: 'पार्टी / किसान का नाम',
    fieldQuantity: 'मात्रा',
    fieldRatePer: 'भाव प्रति',
    clarificationMissingPrefix: 'जानकारी नहीं है:',
    clarificationPaused: 'पूरा होने तक सेव करना रोका गया है।',
    clarificationRateHint: 'बोलें जैसे "Rate 850 kar do" या नीचे भाव लिखें।',
    clarificationQtyHint: 'मात्रा बोलें या नीचे मात्रा भरें।',
    clarificationPartyHint: 'बोलें जैसे "Ramesh kisan" या नीचे पार्टी का नाम लिखें।',
    clarificationMultiHint: 'सेव करने से पहले छूटी जानकारी बोलें या नारंगी बॉक्स भरें।',

    aboutKicker: 'VaniTally के बारे में · बोलकर मंडी खाता',
    aboutHeroTitle: 'भारतीय कृषि मंडियों के लिए हैंड्स-फ्री वॉइस बही-खाता',
    aboutHeroBody:
      'VaniTally रोज़मर्रा के बोले गए थोक सौदों को कुछ ही सेकंड में सटीक डिजिटल बिल और व्हाट्सएप पट्टी में बदल देता है। शोरगुल वाली नीलामी में कागज़ की पर्चियाँ लिखने और हाथ से हिसाब जोड़ने के बजाय, आढ़ती और मुनीम अपनी भाषा में बोलकर तुरंत पक्का हिसाब बना सकते हैं।',
    aboutHighlight1Title: '8 भारतीय भाषाएँ',
    aboutHighlight1Body:
      'हिन्दी, तेलुगु, कन्नड़, तमिल, मलयालम, गुजराती, मराठी और भारतीय अंग्रेज़ी की मिली-जुली बोली और स्थानीय लिपियाँ समझता है।',
    aboutHighlight2Title: 'साफ़ मानवीय आवाज़ में पुष्टि',
    aboutHighlight2Body:
      'कुल देय रकम और बाकी उधार को स्वाभाविक इंसानी आवाज़ में पढ़कर सुनाता है ताकि किसान और आढ़ती दोनों बिना स्क्रीन देखे पुष्टि कर सकें।',
    aboutHighlight3Title: 'सटीक गणित, शून्य गलती',
    aboutHighlight3Body:
      'सभी रुपये का जोड़, कमीशन प्रतिशत और उधार पूरी सटीकता से गिना जाता है और कोई ज़रूरी संख्या छूटने पर सेव रोक दिया जाता है।',
    aboutChallengeKicker: 'रोज़ की समस्या',
    aboutChallengeTitle: 'पारंपरिक मंडी बही-खाते में दिक्कतें क्यों आती हैं',
    aboutChallengePoints: [
      'नीलामी तेज़ी से चलती है — बोरियों की तौल के बीच बड़े फ़ॉर्म टाइप करना मुश्किल होता है।',
      'हाथ से लिखी पर्चियाँ खो जाती हैं या कमीशन व नगद एडवांस पर विवाद होता है।',
      'दर्जनों किसानों और व्यापारियों का बाकी उधार रात को हाथ से मिलाने में घंटों लगते हैं।',
    ],
    aboutSolutionKicker: 'VaniTally का समाधान',
    aboutSolutionTitle: 'मंडी के कामकाज और बोली के अनुसार बनाया गया',
    aboutSolutionPoints: [
      'एक ही सांस में पूरा सौदा बोलें — बोरा, बस्ता, कांदा, भाव, आढ़त और दलाली जैसे स्थानीय शब्दों सहित।',
      'पूरा सौदा मिटाए बिना तुरंत आवाज़ से सुधार करें (जैसे "Rate 1150 kar do")।',
      'तुरंत व्हाट्सएप पट्टी बनाएं और कुल व्यापार, नगद, उधार व कमीशन का लाइव जोड़ देखें।',
    ],
    aboutStepsKicker: 'सरल गाइड',
    aboutStepsTitle: 'आवाज़ से व्हाट्सएप पट्टी तक 4 आसान चरण',
    aboutSteps: [
      {
        title: 'सौदा बोलें या सैंपल दबाएं',
        body: 'अपनी भाषा चुनें और किसान/व्यापारी का नाम, बोरे या क्रेट, फसल, भाव, कमीशन और नगद बोलें। माइक नहीं है? किसी भी सैंपल बटन पर टैप करें।',
      },
      {
        title: 'ऑटो सुरक्षा जाँच और तुरंत सुधार',
        body: 'अगर भाव जैसी ज़रूरी जानकारी छूट जाए, तो सेव रुक जाता है और बॉक्स नारंगी दिखता है। बस "Rate 1150 kar do" बोलकर ठीक कर लें।',
      },
      {
        title: 'स्वाभाविक आवाज़ में रीड-बैक',
        body: 'कुल रकम, कमीशन कटौती, शुद्ध देय, नगद और बाकी उधार को साफ़ मानवीय आवाज़ में सुनकर तुरंत पक्का करें।',
      },
      {
        title: 'सेव करें, व्हाट्सएप पट्टी भेजें और उधार संभालें',
        body: 'सौदे को खाते में सेव करें, व्हाट्सएप पट्टी कॉपी या शेयर करें, बाद में एक टैप में उधार चुकता करें या CSV डाउनलोड करें।',
      },
    ],
    aboutLangTitle: 'समर्थित भाषाएँ और उदाहरण वाक्य',
    aboutLangSubtitle: 'रोमन (हिंग्लिश) और स्थानीय भारतीय लिपियों — दोनों में काम करता है।',
    aboutGlossaryTitle: 'मंडी के मुख्य शब्दों का सरल अर्थ',
    aboutGlossarySubtitle: 'अगर आप मंडी व्यापार में नए हैं, तो ऐप के प्रमुख शब्दों का अर्थ यहाँ समझें।',
    aboutGlossary: [
      {
        term: 'मंडी (Mandi)',
        meaning:
          'कृषि थोक बाज़ार जहाँ किसान प्याज, मिर्ची, टमाटर, आलू, धान और हल्दी जैसी फसलें नीलामी व थोक बिक्री के लिए लाते हैं।',
      },
      {
        term: 'आढ़ती (Arhatiya)',
        meaning:
          'लाइसेंस प्राप्त कमीशन एजेंट जो किसान और थोक खरीदार के बीच सौदा कराते हैं, हिसाब करते हैं और पट्टी जारी करते हैं।',
      },
      {
        term: 'पट्टी (Patti)',
        meaning:
          'सौदे की विस्तृत पर्ची जिसमें मात्रा, भाव, कुल रकम, आढ़त कमीशन, शुद्ध देय, नगद भुगतान और बाकी बकाया लिखा होता है।',
      },
      {
        term: 'उधार / बाकी (Udhaar)',
        meaning:
          'शुद्ध देय रकम में से नगद भुगतान घटाने के बाद बची हुई राशि — जिसे चुकता होने तक ऐप अपने आप ट्रैक करता है।',
      },
    ],
    aboutFooterPrompt: 'खुद आज़माने के लिए तैयार हैं? वॉइस डेस्क पर कोई भी सैंपल सौदा दबाएं या बोलें।',
    backToDeskBtn: 'मंडी डेस्क पर लौटें',
  },

  'te-IN': {
    navVoiceDesk: 'వాయిస్ డెస్క్',
    navActiveDeal: 'ప్రస్తుత డీల్',
    navWhatsAppPatti: 'వాట్సాప్ పట్టీ',
    navMandiLedger: 'మండీ ఖాతా',
    navAbout: 'గురించి',
    navLedgerDesk: 'మండీ డెస్క్',
    openDesk: 'డెస్క్ తెరవండి',
    resetDemo: 'డెమో రీసెట్',
    resetting: 'రీసెట్ అవుతోంది...',
    interfaceLanguageLabel: 'యాప్ భాష',
    howItWorksLink: 'VaniTally ఎలా పనిచేస్తుంది',
    mobileTabVoice: 'వాయిస్',
    mobileTabPatti: 'పట్టీ',
    mobileTabLedger: 'ఖాతా',
    mobileTabAbout: 'గురించి',

    deskTitle: 'మండీ వాయిస్ ఖాతా & పట్టీ డెస్క్',
    deskSubtitle:
      'కమీషన్ ఏజెంట్ల కోసం మాటలతో లెక్కల ఖాతా — హిందీ, తెలుగు, కన్నడ, తమిళం, మలయాళం, గుజరాతీ, మరాఠీ & ఇంగ్లీష్.',

    kpiTotalVolume: 'మొత్తం మండీ వ్యాపారం',
    kpiCashCollected: 'వసూలైన నగదు',
    kpiPendingUdhaar: 'బాకీ ఉధార్',
    kpiCommission: 'కమీషన్ ఆదాయం',
    kpiDealSingular: 'డీల్',
    kpiDealPlural: 'డీల్స్',
    kpiConfirmedSuffix: 'నమోదు',
    kpiCashSub: 'కౌంటర్‌లో చెల్లించిన నగదు',
    kpiUdhaarPendingSub: 'డీల్స్‌లో మిగిలిన బాకీ',
    kpiUdhaarSettledSub: 'అన్ని ఖాతాలు చెల్లించబడ్డాయి',
    kpiCommissionSub: 'మండీ ఏజెంట్ కమీషన్',

    voiceTitle: 'మాటలతో వ్యాపార నమోదు',
    voiceSubtitle: 'మీ భాష ఎంచుకుని డీల్ లేదా మార్పును మాట్లాడండి.',
    voiceLangAria: 'వాయిస్ గుర్తింపు భాష',
    pushToTalk: 'మాట్లాడటానికి నొక్కండి',
    listeningStop: 'వింటోంది — ఆపండి',
    transcriptPlaceholder: 'లేదా ఇక్కడ మండీ డీల్ టైప్ చేయండి...',
    parseBtn: 'విశ్లేషించు',
    speechUnsupportedHint:
      'ఈ బ్రౌజర్‌లో వాయిస్ సపోర్ట్ లేదు; కింద టైప్ చేయండి లేదా శాంపిల్ బటన్ నొక్కండి.',
    micDeniedError:
      'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. అనుమతి ఇవ్వండి లేదా కింది శాంపిల్ డీల్స్ ప్రయత్నించండి.',
    micNoSpeechError: 'మాట వినిపించలేదు. మైక్ నొక్కి స్పష్టంగా మాట్లాడండి.',
    micGenericError: 'వాయిస్ లోపం. మీరు టైప్ చేయవచ్చు లేదా శాంపిల్ డీల్స్ వాడవచ్చు.',
    micStartFailedError: 'మైక్రోఫోన్ ప్రారంభం కాలేదు. Chrome/Edge లేదా శాంపిల్ బటన్లు వాడండి.',
    coreSamplesHeading: 'ప్రధాన టెస్ట్ డీల్స్ (మైక్ అవసరం లేదు)',
    regionalSamplesHeading: 'ప్రాంతీయ మండీ శాంపిల్స్ (నొక్కండి)',
    selectedLabel: 'ఎంచుకున్నారు',
    sampleHinglishLabel: 'హింగ్లీష్ డీల్',
    sampleTeluguLabel: 'తెలుగు-ఇంగ్లీష్ డీల్',
    sampleMissingRateLabel: 'రేటు లేని డీల్',
    sampleInlineEditLabel: 'తక్షణ మార్పు',
    sampleHintGuardrail: 'భద్రత పరీక్ష',
    sampleHintUpdatesRate: 'రేటు మారుతుంది',

    feedbackInlineUpdate: 'పాత వివరాలు పోకుండా కొత్త మార్పు మాత్రమే అప్‌డేట్ అయింది.',
    feedbackPartialDeal: 'పాక్షిక డీల్ నమోదు — మిస్ అయిన వివరాలు ఆరెంజ్‌లో చూపబడ్డాయి.',
    feedbackParsedClean: 'డీల్ సరిగ్గా నమోదైంది. లెక్కలు చూసి సేవ్ చేయండి.',
    feedbackSavedPrefix: 'సేవ్ అయింది',
    feedbackSavedSuffix: 'వాట్సాప్ పట్టీ కాపీ చేయడానికి సిద్ధంగా ఉంది.',
    feedbackDemoRestored: 'డెమో మండీ ఖాతా శాంపిల్ ఎంట్రీలతో పునరుద్ధరించబడింది.',

    inspectorTitle: 'ప్రస్తుత డీల్ పరిశీలన',
    inspectorSubtitle:
      'మార్చడానికి ఏ బాక్స్‌నైనా నొక్కండి లేదా "Rate 1150 kar do" అని మాట్లాడండి.',
    clearBtn: 'క్లియర్',
    clarificationTitle: 'వివరాలు అసంపూర్ణం — సేవ్ ఆపబడింది',
    speakPromptBtn: 'సూచన వినండి',
    preparingShort: 'సిద్ధమవుతోంది...',
    preparingVoice: 'వాయిస్ సిద్ధమవుతోంది...',
    partyNameLabel: 'పార్టీ / రైతు పేరు',
    partyNamePlaceholder: 'ఉదా., సురేష్',
    requiredTag: 'తప్పనిసరి',
    partyRoleLabel: 'పార్టీ రకం',
    roleKisanLabel: 'రైతు / కిసాన్',
    roleBuyerLabel: 'కొనుగోలుదారు / వ్యాపారి',
    qtyUnitLabel: 'పరిమాణం & యూనిట్',
    qtyPlaceholder: 'సంఖ్య',
    commodityLabel: 'పంట / సరుకు',
    commodityPlaceholder: 'మిర్చి, ఉల్లి, టమాటా...',
    ratePerLabel: 'రేటు ప్రతి',
    missingRateTag: 'రేటు లేదు',
    commissionLabel: 'కమీషన్ (%)',
    cashPaidLabel: 'చెల్లించిన నగదు (₹)',
    grossAmountLabel: 'మొత్తం విలువ',
    commissionShortLabel: 'కమీషన్',
    netPayableLabel: 'నికర చెల్లింపు',
    baakiUdhaarLabel: 'బాకీ ఉధార్',
    readBackBtn: 'వాయిస్ వినండి',
    stopVoiceBtn: 'వాయిస్ ఆపండి',
    savingEntryBtn: 'సేవ్ అవుతోంది...',
    resolveFieldsBtn: 'సేవ్ చేయడానికి మిస్ అయిన బాక్స్‌లు నింపండి',
    confirmSaveBtn: 'నిర్ధారించి ఖాతాలో సేవ్ చేయండి',

    pattiTitle: 'వాట్సాప్ పట్టీ ప్రివ్యూ',
    pattiSavedSlipPrefix: 'సేవ్ చేసిన స్లిప్',
    pattiActiveDraftPrefix: 'ప్రస్తుత డ్రాఫ్ట్',
    pattiActiveDraftDefault: 'ప్రస్తుత డ్రాఫ్ట్ ప్రివ్యూ',
    backToDraftBtn: 'డ్రాఫ్ట్‌కు వెళ్ళండి',
    copyPattiBtn: 'వాట్సాప్ పట్టీ కాపీ',
    copiedPattiBtn: 'పట్టీ కాపీ అయింది',
    shareWhatsAppBtn: 'వాట్సాప్‌లో పంపండి',
    readPattiBtn: 'పట్టీ వినండి',
    clipboardBlockedError: 'బ్రౌజర్ కాపీని ఆపింది. టెక్స్ట్ సెలెక్ట్ చేసి కాపీ చేయండి.',

    ledgerTitle: 'ధృవీకరించిన మండీ ఖాతా',
    ledgerPersistedPrefix: 'స్థానికంగా భద్రపరచబడింది',
    recordSingular: 'నమోదు',
    recordPlural: 'నమోదులు',
    filterAll: 'అన్నీ',
    filterUdhaar: 'బాకీ ఉన్నవి',
    filterSettled: 'చెల్లించినవి',
    downloadCsvBtn: 'CSV డౌన్‌లోడ్',
    searchPlaceholder: 'పేరు, పంట లేదా స్లిప్ నంబర్ వెతకండి...',
    noMatchesTitle: 'సరిపోయే మండీ లావాదేవీలు లేవు.',
    noMatchesEmptyHint: 'మొదటి డీల్ నమోదు చేయడానికి మాట్లాడండి లేదా శాంపిల్ నొక్కండి.',
    noMatchesFilterHint: 'ఇతర ఎంట్రీలు చూడటానికి శోధన లేదా ఫిల్టర్ మార్చండి.',
    netPrefix: 'నికర',
    baakiUdhaarPrefix: 'బాకీ ఉధార్',
    paidPrefix: 'చెల్లించింది',
    settledLabel: 'పూర్తయింది',
    cashPaidPrefix: 'నగదు చెల్లింపు',
    pattiBtn: 'పట్టీ',
    settleUdhaarBtn: 'బాకీ తీర్చండి',

    fieldPartyName: 'పార్టీ / రైతు పేరు',
    fieldQuantity: 'పరిమాణం',
    fieldRatePer: 'రేటు ప్రతి',
    clarificationMissingPrefix: 'లోపించిన వివరాలు:',
    clarificationPaused: 'వివరాలు నింపే వరకు సేవ్ ఆపబడింది.',
    clarificationRateHint: 'ఉదాహరణకు "Rate 850 kar do" అని చెప్పండి లేదా కింద రేటు రాయండి.',
    clarificationQtyHint: 'పరిమాణం చెప్పండి లేదా కింద నమోదు చేయండి.',
    clarificationPartyHint: 'రైతు పేరు చెప్పండి లేదా కింద టైప్ చేయండి.',
    clarificationMultiHint: 'సేవ్ చేయడానికి ముందు ఆరెంజ్ బాక్స్‌లలోని వివరాలను పూర్తి చేయండి.',

    aboutKicker: 'VaniTally గురించి · వాయిస్ మండీ ఖాతా',
    aboutHeroTitle: 'భారతీయ వ్యవసాయ మండీల కోసం మాటలతో నడిచే ఖాతా పుస్తకం',
    aboutHeroBody:
      'VaniTally రోజువారీ మాట్లాడే టోకు వ్యాపారాలను సెకన్లలో ఖచ్చితమైన డిజిటల్ బిల్లులుగా మరియు వాట్సాప్ పట్టీ స్లిప్పులుగా మారుస్తుంది. రద్దీగా ఉండే మార్కెట్ యార్డులో కాగితాలపై రాయకుండా, ఏజెంట్లు తమ సొంత భాషలో మాట్లాడి వెంటనే లెక్కను ఖాయం చేసుకోవచ్చు.',
    aboutHighlight1Title: '8 భారతీయ భాషలు',
    aboutHighlight1Body:
      'హిందీ, తెలుగు, కన్నడ, తమిళం, మలయాళం, గుజరాతీ, మరాఠీ మరియు ఇంగ్లీష్ భాషల మిశ్రమ మాటలు & లిపులను అర్థం చేసుకుంటుంది.',
    aboutHighlight2Title: 'సహజమైన మానవ స్వర నిర్ధారణ',
    aboutHighlight2Body:
      'మొత్తం చెల్లింపు మరియు బాకీ మొత్తాన్ని స్పష్టమైన మనిషి గొంతులో వినిపిస్తుంది, తద్వారా రైతు మరియు ఏజెంట్ ఇద్దరూ నిర్ధారించుకోవచ్చు.',
    aboutHighlight3Title: 'ఖచ్చితమైన గణితం, తప్పులకు తావు లేదు',
    aboutHighlight3Body:
      'రూపాయల లెక్క, కమీషన్ మరియు బాకీని ఖచ్చితంగా గణిస్తుంది; ముఖ్యమైన సంఖ్య లేకపోతే సేవ్ చేయకుండా ఆపుతుంది.',
    aboutChallengeKicker: 'రోజువారీ సమస్య',
    aboutChallengeTitle: 'పాత మండీ ఖాతా పద్ధతిలో ఇబ్బందులు',
    aboutChallengePoints: [
      'వేలం వేగంగా జరుగుతుంది — బస్తాలు తూకం వేస్తూ ఫారాలు టైప్ చేయడం కష్టం.',
      'చేతితో రాసిన స్లిప్పులు పోవడం లేదా కమీషన్, నగదుపై వివాదాలు రావడం సాధారణం.',
      'రాత్రిపూట పదుల సంఖ్యలో రైతుల బాకీ లెక్కలు కూడటానికి గంటలు పడుతుంది.',
    ],
    aboutSolutionKicker: 'VaniTally పరిష్కారం',
    aboutSolutionTitle: 'మండీ ఏజెంట్లు మాట్లాడే తీరుకు అనుగుణంగా రూపొందించబడింది',
    aboutSolutionPoints: [
      'బస్తా, మిర్చి, రైతు, రేటు, కమీషన్ వంటి ప్రాంతీయ పదాలతో ఒకేసారి పూర్తి డీల్ మాట్లాడండి.',
      'మిగిలిన వివరాలు పోకుండా మాటతోనే రేటు లేదా నగదు మార్చుకోండి.',
      'వెంటనే వాట్సాప్ పట్టీ తయారు చేసి, రోజువారీ వ్యాపారం, నగదు మరియు బాకీ మొత్తాలను లైవ్‌లో చూడండి.',
    ],
    aboutStepsKicker: '4 సులభ దశలు',
    aboutStepsTitle: 'మాట నుండి వాట్సాప్ పట్టీ వరకు ప్రక్రియ',
    aboutSteps: [
      {
        title: 'డీల్ మాట్లాడండి లేదా శాంపిల్ నొక్కండి',
        body: 'మీ భాష ఎంచుకుని రైతు పేరు, బస్తాలు, పంట, రేటు, కమీషన్ మరియు నగదు చెప్పండి. మైక్ లేకపోతే శాంపిల్ నొక్కండి.',
      },
      {
        title: 'ఆటో భద్రతా తనిఖీ & తక్షణ మార్పు',
        body: 'రేటు వంటి ముఖ్య వివరాలు లేకపోతే ఆరెంజ్ రంగులో చూపి సేవ్ ఆపుతుంది. "Rate 1150 kar do" అని చెప్పి మార్చండి.',
      },
      {
        title: 'స్పష్టమైన మానవ స్వరంలో చదివి వినిపించడం',
        body: 'మొత్తం విలువ, కమీషన్, నికర చెల్లింపు మరియు బాకీని సహజ స్వరంలో విని నిర్ధారించుకోండి.',
      },
      {
        title: 'సేవ్ చేసి వాట్సాప్ పట్టీ పంపండి',
        body: 'ఖాతాలో సేవ్ చేసి, వాట్సాప్ పట్టీ షేర్ చేయండి, బాకీని ఒక్క ట్యాప్‌లో క్లియర్ చేయండి లేదా CSV డౌన్‌లోడ్ చేయండి.',
      },
    ],
    aboutLangTitle: 'మద్దతు ఉన్న భాషలు & ఉదాహరణలు',
    aboutLangSubtitle: 'రోమన్ ఇంగ్లీష్ మరియు స్థానిక భారతీయ లిపులు రెండింటిలోనూ పనిచేస్తుంది.',
    aboutGlossaryTitle: 'మండీ పదాల సులభ అర్థం',
    aboutGlossarySubtitle: 'యాప్‌లో ఉపయోగించే ముఖ్యమైన మార్కెట్ పదాల అర్థం ఇక్కడ చూడండి.',
    aboutGlossary: [
      {
        term: 'మండీ (Mandi)',
        meaning: 'రైతులు ఉల్లి, మిర్చి, టమాటా, వరి, పసుపు వంటి పంటలను టోకుగా అమ్మే వ్యవసాయ మార్కెట్ యార్డ్.',
      },
      {
        term: 'ఆఢతియా / కమీషన్ ఏజెంట్',
        meaning: 'రైతులు మరియు కొనుగోలుదారుల మధ్య అమ్మకాలు జరిపి లెక్కల పట్టీ ఇచ్చే మార్కెట్ మధ్యవర్తి.',
      },
      {
        term: 'పట్టీ (Patti)',
        meaning: 'పరిమాణం, రేటు, మొత్తం, కమీషన్, నికర చెల్లింపు, నగదు మరియు బాకీ వివరాలతో కూడిన రసీదు.',
      },
      {
        term: 'ఉధార్ / బాకీ',
        meaning: 'నికర చెల్లింపులో నగదు తీసివేయగా మిగిలిన బకాయి మొత్తం.',
      },
    ],
    aboutFooterPrompt: 'మీరే ప్రయత్నించడానికి సిద్ధమా? వాయిస్ డెస్క్‌లో శాంపిల్ డీల్ నొక్కండి లేదా మాట్లాడండి.',
    backToDeskBtn: 'మండీ డెస్క్‌కు తిరిగి వెళ్ళండి',
  },

  'kn-IN': {
    navVoiceDesk: 'ಧ್ವನಿ ಡೆಸ್ಕ್',
    navActiveDeal: 'ಪ್ರಸ್ತುತ ವ್ಯವಹಾರ',
    navWhatsAppPatti: 'ವಾಟ್ಸಾಪ್ ಪಟ್ಟಿ',
    navMandiLedger: 'ಮಂಡಿ ಖಾತೆ',
    navAbout: 'ಮಾಹಿತಿ',
    navLedgerDesk: 'ಮಂಡಿ ಡೆಸ್ಕ್',
    openDesk: 'ಡೆಸ್ಕ್ ತೆರೆಯಿರಿ',
    resetDemo: 'ಡೆಮೊ ರಿಸೆಟ್',
    resetting: 'ರಿಸೆಟ್ ಆಗುತ್ತಿದೆ...',
    interfaceLanguageLabel: 'ಆ್ಯಪ್ ಭಾಷೆ',
    howItWorksLink: 'VaniTally ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
    mobileTabVoice: 'ಧ್ವನಿ',
    mobileTabPatti: 'ಪಟ್ಟಿ',
    mobileTabLedger: 'ಖಾತೆ',
    mobileTabAbout: 'ಮಾಹಿತಿ',

    deskTitle: 'ಮಂಡಿ ಧ್ವನಿ ಖಾತೆ ಮತ್ತು ಪಟ್ಟಿ ಡೆಸ್ಕ್',
    deskSubtitle:
      'ಮಂಡಿ ದಲ್ಲಾಳಿಗಳಿಗೆ ಧ್ವನಿ ಆಧಾರಿತ ಲೆಕ್ಕ — ಹಿಂದಿ, ತೆಲುಗು, ಕನ್ನಡ, ತಮಿಳು, ಮಲಯಾಳಂ, ಗುಜರಾತಿ, ಮರಾಠಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್.',

    kpiTotalVolume: 'ಒಟ್ಟು ಮಂಡಿ ವಹಿವಾಟು',
    kpiCashCollected: 'ನಗದು ಸಂಗ್ರಹ',
    kpiPendingUdhaar: 'ಬಾಕಿ ಸಾಲ',
    kpiCommission: 'ಕಮಿಷನ್ ಆದಾಯ',
    kpiDealSingular: 'ವ್ಯವಹಾರ',
    kpiDealPlural: 'ವ್ಯವಹಾರಗಳು',
    kpiConfirmedSuffix: 'ದಾಖಲು',
    kpiCashSub: 'ಕೌಂಟರ್‌ನಲ್ಲಿ ಪಾವತಿಸಿದ ನಗದು',
    kpiUdhaarPendingSub: 'ವ್ಯವಹಾರಗಳ ಬಾಕಿ ಮೊತ್ತ',
    kpiUdhaarSettledSub: 'ಎಲ್ಲಾ ಖಾತೆಗಳು ಚುಕ್ತಾ',
    kpiCommissionSub: 'ಮಂಡಿ ಕಮಿಷನ್ ಶುಲ್ಕ',

    voiceTitle: 'ಧ್ವನಿ ಮೂಲಕ ವ್ಯವಹಾರ ದಾಖಲು',
    voiceSubtitle: 'ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ ವ್ಯವಹಾರ ಅಥವಾ ತಿದ್ದುಪಡಿ ಮಾತನಾಡಿ.',
    voiceLangAria: 'ಧ್ವನಿ ಭಾಷೆ ಆಯ್ಕೆ',
    pushToTalk: 'ಮಾತನಾಡಲು ಒತ್ತಿರಿ',
    listeningStop: 'ಆಲಿಸುತ್ತಿದೆ — ನಿಲ್ಲಿಸಿ',
    transcriptPlaceholder: 'ಅಥವಾ ಇಲ್ಲಿ ವ್ಯವಹಾರ ಟೈಪ್ ಮಾಡಿ...',
    parseBtn: 'ವಿಶ್ಲೇಷಿಸಿ',
    speechUnsupportedHint:
      'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಸೌಲಭ್ಯವಿಲ್ಲ; ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾದರಿ ಬಟನ್ ಒತ್ತಿರಿ.',
    micDeniedError:
      'ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಅನುಮತಿ ನೀಡಿ ಅಥವಾ ಕೆಳಗಿನ ಮಾದರಿಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ.',
    micNoSpeechError: 'ಧ್ವನಿ ಕೇಳಿಸಲಿಲ್ಲ. ಮೈಕ್ ಒತ್ತಿ ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ.',
    micGenericError: 'ಧ್ವನಿ ದೋಷ. ನೀವು ಟೈಪ್ ಮಾಡಬಹುದು ಅಥವಾ ಮಾದರಿಗಳನ್ನು ಬಳಸಬಹುದು.',
    micStartFailedError: 'ಮೈಕ್ ಆರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. Chrome/Edge ಅಥವಾ ಮಾದರಿ ಬಟನ್ ಬಳಸಿ.',
    coreSamplesHeading: 'ಮುಖ್ಯ ಪರೀಕ್ಷಾ ವ್ಯವಹಾರಗಳು (ಮೈಕ್ ಅಗತ್ಯವಿಲ್ಲ)',
    regionalSamplesHeading: 'ಪ್ರಾದೇಶಿಕ ಮಂಡಿ ಮಾದರಿಗಳು (ಒತ್ತಿರಿ)',
    selectedLabel: 'ಆಯ್ಕೆ',
    sampleHinglishLabel: 'ಹಿಂಗ್ಲಿಷ್ ಡೀಲ್',
    sampleTeluguLabel: 'ತೆಲುಗು-ಇಂಗ್ಲಿಷ್ ಡೀಲ್',
    sampleMissingRateLabel: 'ಬೆಲೆ ಇಲ್ಲದ ಡೀಲ್',
    sampleInlineEditLabel: 'ತ್ವರಿತ ತಿದ್ದುಪಡಿ',
    sampleHintGuardrail: 'ಸುರಕ್ಷತಾ ಪರೀಕ್ಷೆ',
    sampleHintUpdatesRate: 'ಬೆಲೆ ಬದಲಾವಣೆ',

    feedbackInlineUpdate: 'ಹಳೆಯ ವಿವರ ಅಳಿಸದೆ ಹೊಸ ತಿದ್ದುಪಡಿ ಮಾತ್ರ ಅಪ್‌ಡೇಟ್ ಆಗಿದೆ.',
    feedbackPartialDeal: 'ಅಪೂರ್ಣ ವ್ಯವಹಾರ — ಬಾಕಿ ಇರುವ ಅಗತ್ಯ ವಿವರಗಳು ಕಿತ್ತಳೆ ಬಣ್ಣದಲ್ಲಿವೆ.',
    feedbackParsedClean: 'ವ್ಯವಹಾರ ಸರಿಯಾಗಿ ಓದಲಾಗಿದೆ. ಮೊತ್ತ ಪರಿಶೀಲಿಸಿ ಉಳಿಸಿ.',
    feedbackSavedPrefix: 'ಉಳಿಸಲಾಗಿದೆ',
    feedbackSavedSuffix: 'ವಾಟ್ಸಾಪ್ ಪಟ್ಟಿ ಕಾಪಿ ಮಾಡಲು ಸಿದ್ಧವಾಗಿದೆ.',
    feedbackDemoRestored: 'ಡೆಮೊ ಮಂಡಿ ಖಾತೆ ಮಾದರಿ ದಾಖಲೆಗಳಿಗೆ ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ.',

    inspectorTitle: 'ಪ್ರಸ್ತುತ ವ್ಯವಹಾರ ಪರಿಶೀಲನೆ',
    inspectorSubtitle:
      'ಬದಲಿಸಲು ಯಾವುದೇ ಕ್ಷೇತ್ರ ಒತ್ತಿರಿ ಅಥವಾ "Rate 1150 kar do" ಎಂದು ಮಾತನಾಡಿ.',
    clearBtn: 'ತೆರವು',
    clarificationTitle: 'ವಿವರ ಅಪೂರ್ಣ — ಉಳಿಸುವುದು ತಡೆಹಿಡಿಯಲಾಗಿದೆ',
    speakPromptBtn: 'ಸೂಚನೆ ಕೇಳಿ',
    preparingShort: 'ಸಿದ್ಧವಾಗುತ್ತಿದೆ...',
    preparingVoice: 'ಧ್ವನಿ ಸಿದ್ಧವಾಗುತ್ತಿದೆ...',
    partyNameLabel: 'ಪಾರ್ಟಿ / ರೈತರ ಹೆಸರು',
    partyNamePlaceholder: 'ಉದಾ., ಬಸವರಾಜ್',
    requiredTag: 'ಅಗತ್ಯ',
    partyRoleLabel: 'ಪಾರ್ಟಿ ವಿಧ',
    roleKisanLabel: 'ರೈತ / ಕಿಸಾನ್',
    roleBuyerLabel: 'ಖರೀದಿದಾರ / ವ್ಯಾಪಾರಿ',
    qtyUnitLabel: 'ಪ್ರಮಾಣ ಮತ್ತು ಘಟಕ',
    qtyPlaceholder: 'ಪ್ರಮಾಣ',
    commodityLabel: 'ಬೆಳೆ / ಸರಕು',
    commodityPlaceholder: 'ಈರುಳ್ಳಿ, ಮೆಣಸಿನಕಾಯಿ, ಟೊಮೆಟೊ...',
    ratePerLabel: 'ಬೆಲೆ ಪ್ರತಿ',
    missingRateTag: 'ಬೆಲೆ ಇಲ್ಲ',
    commissionLabel: 'ಕಮಿಷನ್ (%)',
    cashPaidLabel: 'ನಗದು ಪಾವತಿ (₹)',
    grossAmountLabel: 'ಒಟ್ಟು ಮೊತ್ತ',
    commissionShortLabel: 'ಕಮಿಷನ್',
    netPayableLabel: 'ನಿವ್ವಳ ಪಾವತಿ',
    baakiUdhaarLabel: 'ಬಾಕಿ ಸಾಲ',
    readBackBtn: 'ಧ್ವನಿ ಕೇಳಿ',
    stopVoiceBtn: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ',
    savingEntryBtn: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
    resolveFieldsBtn: 'ಉಳಿಸಲು ಬಾಕಿ ಕ್ಷೇತ್ರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ',
    confirmSaveBtn: 'ದೃಢೀಕರಿಸಿ ಖಾತೆಯಲ್ಲಿ ಉಳಿಸಿ',

    pattiTitle: 'ವಾಟ್ಸಾಪ್ ಪಟ್ಟಿ ಪೂರ್ವವೀಕ್ಷಣೆ',
    pattiSavedSlipPrefix: 'ಉಳಿಸಿದ ರಸೀದಿ',
    pattiActiveDraftPrefix: 'ಪ್ರಸ್ತುತ ಕರಡು',
    pattiActiveDraftDefault: 'ಪ್ರಸ್ತುತ ಕರಡು ಪೂರ್ವವೀಕ್ಷಣೆ',
    backToDraftBtn: 'ಕರಡಿಗೆ ಹಿಂತಿರುಗಿ',
    copyPattiBtn: 'ವಾಟ್ಸಾಪ್ ಪಟ್ಟಿ ಕಾಪಿ',
    copiedPattiBtn: 'ಪಟ್ಟಿ ಕಾಪಿ ಆಗಿದೆ',
    shareWhatsAppBtn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಹಂಚಿ',
    readPattiBtn: 'ಪಟ್ಟಿ ಕೇಳಿ',
    clipboardBlockedError: 'ಬ್ರೌಸರ್ ಕಾಪಿ ತಡೆದಿದೆ. ದಯವಿಟ್ಟು ಪಠ್ಯವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಕಾಪಿ ಮಾಡಿ.',

    ledgerTitle: 'ದೃಢೀಕೃತ ಮಂಡಿ ಖಾತೆ',
    ledgerPersistedPrefix: 'ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಸಲಾಗಿದೆ',
    recordSingular: 'ದಾಖಲೆ',
    recordPlural: 'ದಾಖಲೆಗಳು',
    filterAll: 'ಎಲ್ಲಾ',
    filterUdhaar: 'ಬಾಕಿ ಇರುವವು',
    filterSettled: 'ಚುಕ್ತಾ ಆದವು',
    downloadCsvBtn: 'CSV ಡೌನ್‌ಲೋಡ್',
    searchPlaceholder: 'ಹೆಸರು, ಬೆಳೆ ಅಥವಾ ರಸೀದಿ ಸಂಖ್ಯೆ ಹುಡುಕಿ...',
    noMatchesTitle: 'ಹೊಂದುವ ಮಂಡಿ ವ್ಯವಹಾರಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
    noMatchesEmptyHint: 'ಮೊದಲ ವ್ಯವಹಾರ ದಾಖಲಿಸಲು ಮಾತನಾಡಿ ಅಥವಾ ಮಾದರಿ ಒತ್ತಿರಿ.',
    noMatchesFilterHint: 'ಇತರ ದಾಖಲೆ ನೋಡಲು ಹುಡುಕಾಟ ಅಥವಾ ಫಿಲ್ಟರ್ ಬದಲಿಸಿ.',
    netPrefix: 'ನಿವ್ವಳ',
    baakiUdhaarPrefix: 'ಬಾಕಿ ಸಾಲ',
    paidPrefix: 'ಪಾವತಿ',
    settledLabel: 'ಚುಕ್ತಾ',
    cashPaidPrefix: 'ನಗದು ಪಾವತಿ',
    pattiBtn: 'ಪಟ್ಟಿ',
    settleUdhaarBtn: 'ಬಾಕಿ ಚುಕ್ತಾ ಮಾಡಿ',

    fieldPartyName: 'ರೈತ / ಪಾರ್ಟಿ ಹೆಸರು',
    fieldQuantity: 'ಪ್ರಮಾಣ',
    fieldRatePer: 'ಬೆಲೆ ಪ್ರತಿ',
    clarificationMissingPrefix: 'ಲಭ್ಯವಿಲ್ಲದ ವಿವರ:',
    clarificationPaused: 'ಪೂರ್ಣಗೊಳಿಸುವವರೆಗೆ ಉಳಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಲಾಗಿದೆ.',
    clarificationRateHint: 'ಉದಾ. "Rate 850 kar do" ಎಂದು ಹೇಳಿ ಅಥವಾ ಕೆಳಗೆ ಬೆಲೆ ನಮೂದಿಸಿ.',
    clarificationQtyHint: 'ಪ್ರಮಾಣವನ್ನು ಹೇಳಿ ಅಥವಾ ಕೆಳಗೆ ನಮೂದಿಸಿ.',
    clarificationPartyHint: 'ಹೆಸರನ್ನು ಹೇಳಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
    clarificationMultiHint: 'ಉಳಿಸುವ ಮೊದಲು ಕಿತ್ತಳೆ ಬಣ್ಣದ ಕ್ಷೇತ್ರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.',

    aboutKicker: 'VaniTally ಬಗ್ಗೆ · ಧ್ವನಿ ಮಂಡಿ ಖಾತೆ',
    aboutHeroTitle: 'ಭಾರತೀಯ ಕೃಷಿ ಮಂಡಿಗಳಿಗಾಗಿ ಧ್ವನಿ ಆಧಾರಿತ ಲೆಕ್ಕಪತ್ರ',
    aboutHeroBody:
      'VaniTally ದಿನನಿತ್ಯದ ಮಾತಿನ ಸಗಟು ವ್ಯವಹಾರಗಳನ್ನು ಕ್ಷಣಗಳಲ್ಲಿ ನಿಖರವಾದ ಡಿಜಿಟಲ್ ಬಿಲ್ ಮತ್ತು ವಾಟ್ಸಾಪ್ ಪಟ್ಟಿ ರಸೀದಿಗಳಾಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ. ಗದ್ದಲದ ಹರಾಜಿನಲ್ಲಿ ಕಾಗದದ ಮೇಲೆ ಬರೆಯುವ ಬದಲು, ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಿ ತಕ್ಷಣ ದೃಢೀಕರಿಸಬಹುದು.',
    aboutHighlight1Title: '8 ಭಾರತೀಯ ಭಾಷೆಗಳು',
    aboutHighlight1Body:
      'ಹಿಂದಿ, ತೆಲುಗು, ಕನ್ನಡ, ತಮಿಳು, ಮಲಯಾಳಂ, ಗುಜರಾತಿ, ಮರಾಠಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಭಾಷೆಗಳ ಮಾತು ಮತ್ತು ಲಿಪಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತದೆ.',
    aboutHighlight2Title: 'ಸಹಜ ಮಾನವ ಧ್ವನಿ ದೃಢೀಕರಣ',
    aboutHighlight2Body:
      'ನಿವ್ವಳ ಮೊತ್ತ ಮತ್ತು ಬಾಕಿ ಸಾಲವನ್ನು ಸ್ಪಷ್ಟ ಮಾನವ ಧ್ವನಿಯಲ್ಲಿ ಓದಿ ಹೇಳುತ್ತದೆ, ಇದರಿಂದ ರೈತ ಮತ್ತು ದಲ್ಲಾಳಿ ಇಬ್ಬರೂ ಪರೀಕ್ಷಿಸಬಹುದು.',
    aboutHighlight3Title: 'ನಿಖರ ಲೆಕ್ಕಾಚಾರ, ತಪ್ಪುಗಳಿಲ್ಲ',
    aboutHighlight3Body:
      'ಎಲ್ಲಾ ರೂಪಾಯಿ ಲೆಕ್ಕ, ಕಮಿಷನ್ ಮತ್ತು ಬಾಕಿಯನ್ನು ನಿಖರವಾಗಿ ಲೆಕ್ಕಹಾಕುತ್ತದೆ; ಅಗತ್ಯ ಸಂಖ್ಯೆ ಇಲ್ಲದಿದ್ದರೆ ಉಳಿಸುವುದನ್ನು ತಡೆಯುತ್ತದೆ.',
    aboutChallengeKicker: 'ದೈನಂದಿನ ಸವಾಲು',
    aboutChallengeTitle: 'ಸಾಂಪ್ರದಾಯಿಕ ಮಂಡಿ ಲೆಕ್ಕಪತ್ರ ಏಕೆ ಕಷ್ಟವಾಗುತ್ತದೆ',
    aboutChallengePoints: [
      'ಹರಾಜು ವೇಗವಾಗಿ ನಡೆಯುತ್ತದೆ — ಚೀಲ ತೂಕ ಮಾಡುತ್ತಾ ಟೈಪ್ ಮಾಡುವುದು ಕಷ್ಟ.',
      'ಕೈಬರಹದ ಚೀಟಿಗಳು ಕಳೆದುಹೋಗುತ್ತವೆ ಅಥವಾ ಕಮಿಷನ್ ಮತ್ತು ನಗದು ಬಗ್ಗೆ ಗೊಂದಲ ಉಂಟಾಗುತ್ತದೆ.',
      'ಹಲವಾರು ರೈತರ ಬಾಕಿ ಸಾಲವನ್ನು ರಾತ್ರಿ ಕೈಯಿಂದ ಲೆಕ್ಕಹಾಕಲು ಗಂಟೆಗಳು ಬೇಕಾಗುತ್ತವೆ.',
    ],
    aboutSolutionKicker: 'VaniTally ಪರಿಹಾರ',
    aboutSolutionTitle: 'ಮಂಡಿ ಭಾಷೆ ಮತ್ತು ಕೆಲಸದ ಶೈಲಿಗೆ ತಕ್ಕಂತೆ ನಿರ್ಮಿಸಲಾಗಿದೆ',
    aboutSolutionPoints: [
      'ಚೀಲ, ಈರುಳ್ಳಿ, ರೈತ, ಬೆಲೆ, ಕಮಿಷನ್ ಮುಂತಾದ ಸ್ಥಳೀಯ ಪದಗಳೊಂದಿಗೆ ಒಂದೇ ಉಸಿರಿನಲ್ಲಿ ವ್ಯವಹಾರ ಹೇಳಿ.',
      'ಇತರ ವಿವರ ಅಳಿಸದೆ ಧ್ವನಿಯಿಂದಲೇ ಬೆಲೆ ಅಥವಾ ನಗದು ತಿದ್ದುಪಡಿ ಮಾಡಿ.',
      'ತಕ್ಷಣ ವಾಟ್ಸಾಪ್ ಪಟ್ಟಿ ರಚಿಸಿ ಮತ್ತು ದಿನದ ವಹಿವಾಟು, ನಗದು, ಬಾಕಿ ಹಾಗೂ ಕಮಿಷನ್ ಲೈವ್ ನೋಡಿ.',
    ],
    aboutStepsKicker: '4 ಸುಲಭ ಹಂತಗಳು',
    aboutStepsTitle: 'ಧ್ವನಿಯಿಂದ ವಾಟ್ಸಾಪ್ ಪಟ್ಟಿಯವರೆಗೆ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
    aboutSteps: [
      {
        title: 'ವ್ಯವಹಾರ ಹೇಳಿ ಅಥವಾ ಮಾದರಿ ಒತ್ತಿರಿ',
        body: 'ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ ರೈತರ ಹೆಸರು, ಚೀಲಗಳು, ಬೆಳೆ, ಬೆಲೆ, ಕಮಿಷನ್ ಮತ್ತು ನಗದು ಹೇಳಿ. ಮೈಕ್ ಇಲ್ಲದಿದ್ದರೆ ಮಾದರಿ ಒತ್ತಿರಿ.',
      },
      {
        title: 'ಸ್ವಯಂಚಾಲಿತ ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ',
        body: 'ಬೆಲೆ ಬಿಟ್ಟುಹೋದರೆ ಕಿತ್ತಳೆ ಬಣ್ಣದಲ್ಲಿ ತೋರಿಸಿ ಉಳಿಸುವುದನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ. "Rate 1150 kar do" ಎಂದು ಹೇಳಿ ಸರಿಪಡಿಸಿ.',
      },
      {
        title: 'ಸ್ಪಷ್ಟ ಮಾನವ ಧ್ವನಿಯಲ್ಲಿ ಓದುವುದು',
        body: 'ಒಟ್ಟು ಮೊತ್ತ, ಕಮಿಷನ್, ನಿವ್ವಳ ಪಾವತಿ ಮತ್ತು ಬಾಕಿಯನ್ನು ಸಹಜ ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ ದೃಢೀಕರಿಸಿ.',
      },
      {
        title: 'ಉಳಿಸಿ, ವಾಟ್ಸಾಪ್ ಪಟ್ಟಿ ಹಂಚಿ ಮತ್ತು ಬಾಕಿ ನಿರ್ವಹಿಸಿ',
        body: 'ಖಾತೆಯಲ್ಲಿ ಉಳಿಸಿ, ವಾಟ್ಸಾಪ್ ಪಟ್ಟಿ ಕಳುಹಿಸಿ, ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ ಬಾಕಿ ಚುಕ್ತಾ ಮಾಡಿ ಅಥವಾ CSV ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.',
      },
    ],
    aboutLangTitle: 'ಬೆಂಬಲಿತ ಭಾಷೆಗಳು ಮತ್ತು ಉದಾಹರಣೆಗಳು',
    aboutLangSubtitle: 'ರೋಮನ್ ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಸ್ಥಳೀಯ ಭಾರತೀಯ ಲಿಪಿಗಳಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
    aboutGlossaryTitle: 'ಮಂಡಿ ಪದಗಳ ಸರಳ ಅರ್ಥ',
    aboutGlossarySubtitle: 'ಆ್ಯಪ್‌ನಲ್ಲಿರುವ ಮುಖ್ಯ ಮಾರುಕಟ್ಟೆ ಪದಗಳ ಅರ್ಥವನ್ನು ಇಲ್ಲಿ ತಿಳಿಯಿರಿ.',
    aboutGlossary: [
      {
        term: 'ಮಂಡಿ (Mandi)',
        meaning: 'ರೈತರು ಈರುಳ್ಳಿ, ಮೆಣಸಿನಕಾಯಿ, ಟೊಮೆಟೊ, ಭತ್ತ, ಅರಿಶಿನ ಮುಂತಾದ ಬೆಳೆಗಳನ್ನು ಸಗಟು ಮಾರಾಟ ಮಾಡುವ ಕೃಷಿ ಮಾರುಕಟ್ಟೆ.',
      },
      {
        term: 'ಆಢತಿಯಾ / ಕಮಿಷನ್ ಏಜೆಂಟ್',
        meaning: 'ರೈತರು ಮತ್ತು ಖರೀದಿದಾರರ ನಡುವೆ ಮಾರಾಟ ನಡೆಸಿ ಲೆಕ್ಕದ ಪಟ್ಟಿ ನೀಡುವ ಪರವಾನಗಿ ಪಡೆದ ಮಧ್ಯವರ್ತಿ.',
      },
      {
        term: 'ಪಟ್ಟಿ (Patti)',
        meaning: 'ಪ್ರಮಾಣ, ಬೆಲೆ, ಒಟ್ಟು ಮೊತ್ತ, ಕಮಿಷನ್, ನಿವ್ವಳ ಪಾವತಿ, ನಗದು ಮತ್ತು ಬಾಕಿ ವಿವರವಿರುವ ರಸೀದಿ.',
      },
      {
        term: 'ಉಧಾರ್ / ಬಾಕಿ ಸಾಲ',
        meaning: 'ನಿವ್ವಳ ಮೊತ್ತದಲ್ಲಿ ನಗದು ಕಳೆದ ನಂತರ ಉಳಿಯುವ ಬಾಕಿ ಹಣ.',
      },
    ],
    aboutFooterPrompt: 'ನೀವೇ ಪರೀಕ್ಷಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ? ಧ್ವನಿ ಡೆಸ್ಕ್‌ನಲ್ಲಿ ಮಾದರಿ ಒತ್ತಿರಿ ಅಥವಾ ಮಾತನಾಡಿ.',
    backToDeskBtn: 'ಮಂಡಿ ಡೆಸ್ಕ್‌ಗೆ ಹಿಂತಿರುಗಿ',
  },

  'ta-IN': {
    navVoiceDesk: 'குரல் மேசை',
    navActiveDeal: 'நடப்பு வியாபாரம்',
    navWhatsAppPatti: 'வாட்ஸ்அப் பட்டி',
    navMandiLedger: 'மண்டி கணக்கு',
    navAbout: 'பற்றி',
    navLedgerDesk: 'மண்டி மேசை',
    openDesk: 'மேசை திற',
    resetDemo: 'டெமோ மீட்டமை',
    resetting: 'மீட்டமைக்கிறது...',
    interfaceLanguageLabel: 'செயலி மொழி',
    howItWorksLink: 'VaniTally எவ்வாறு செயல்படுகிறது',
    mobileTabVoice: 'குரல்',
    mobileTabPatti: 'பட்டி',
    mobileTabLedger: 'கணக்கு',
    mobileTabAbout: 'பற்றி',

    deskTitle: 'மண்டி குரல் கணக்கு & பட்டி மேசை',
    deskSubtitle:
      'கமிஷன் முகவர்களுக்கான குரல் வழி கணக்கு — இந்தி, தெலுங்கு, கன்னடம், தமிழ், மலையாளம், குஜராத்தி, மராத்தி & ஆங்கிலம்.',

    kpiTotalVolume: 'மொத்த மண்டி வணிகம்',
    kpiCashCollected: 'வசூலான ரொக்கம்',
    kpiPendingUdhaar: 'பாக்கி கடன்',
    kpiCommission: 'கமிஷன் வருவாய்',
    kpiDealSingular: 'வியாபாரம்',
    kpiDealPlural: 'வியாபாரங்கள்',
    kpiConfirmedSuffix: 'பதிவு',
    kpiCashSub: 'கவுண்டரில் செலுத்திய ரொக்கம்',
    kpiUdhaarPendingSub: 'நிலுவையில் உள்ள பாக்கி',
    kpiUdhaarSettledSub: 'அனைத்து கணக்குகளும் தீர்ந்தன',
    kpiCommissionSub: 'மண்டி முகவர் தரகு',

    voiceTitle: 'குரல் வழி வியாபார பதிவு',
    voiceSubtitle: 'மொழியைத் தேர்ந்தெடுத்து வியாபாரம் அல்லது திருத்தத்தைப் பேசுங்கள்.',
    voiceLangAria: 'குரல் அங்கீகார மொழி',
    pushToTalk: 'பேச அழுத்தவும்',
    listeningStop: 'கேட்கிறது — நிறுத்து',
    transcriptPlaceholder: 'அல்லது மண்டி வியாபாரத்தை இங்கே தட்டச்சு செய்யவும்...',
    parseBtn: 'பகுப்பாய்வு',
    speechUnsupportedHint:
      'இந்த உலாவியில் குரல் ஆதரவு இல்லை; கீழே தட்டச்சு செய்யவும் அல்லது மாதிரி பொத்தானை அழுத்தவும்.',
    micDeniedError:
      'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. அனுமதி வழங்கவும் அல்லது கீழே உள்ள மாதிரிகளை முயற்சிக்கவும்.',
    micNoSpeechError: 'குரல் கேட்கவில்லை. மைக்கை அழுத்தித் தெளிவாகப் பேசுங்கள்.',
    micGenericError: 'குரல் பிழை. தட்டச்சு செய்யலாம் அல்லது மாதிரி வியாபாரங்களைப் பயன்படுத்தலாம்.',
    micStartFailedError: 'மைக்கைத் தொடங்க முடியவில்லை. Chrome/Edge அல்லது மாதிரிகளைப் பயன்படுத்தவும்.',
    coreSamplesHeading: 'முக்கிய சோதனை வியாபாரங்கள் (மைக் தேவையில்லை)',
    regionalSamplesHeading: 'பிராந்திய மண்டி மாதிரிகள் (தட்டவும்)',
    selectedLabel: 'தேர்வு',
    sampleHinglishLabel: 'ஹிங்கிலீஷ் டீல்',
    sampleTeluguLabel: 'தெலுங்கு-ஆங்கிலம் டீல்',
    sampleMissingRateLabel: 'விலை இல்லாத டீல்',
    sampleInlineEditLabel: 'உடனடி திருத்தம்',
    sampleHintGuardrail: 'பாதுகாப்பு சோதனை',
    sampleHintUpdatesRate: 'விலை மாற்றம்',

    feedbackInlineUpdate: 'பழைய விவரங்களை அழிக்காமல் புதிய மாற்றம் மட்டும் புதுப்பிக்கப்பட்டது.',
    feedbackPartialDeal: 'பகுதி வியாபாரம் பதிவு — விடுபட்ட முக்கிய விவரங்கள் ஆரஞ்சு நிறத்தில் உள்ளன.',
    feedbackParsedClean: 'வியாபாரம் சரியாகப் படிக்கப்பட்டது. தொகையைச் சரிபார்த்து சேமிக்கவும்.',
    feedbackSavedPrefix: 'சேமிக்கப்பட்டது',
    feedbackSavedSuffix: 'வாட்ஸ்அப் பட்டி நகலெடுக்கத் தயாராக உள்ளது.',
    feedbackDemoRestored: 'டெமோ மண்டி கணக்கு மாதிரி பதிவுகளுடன் மீட்டமைக்கப்பட்டது.',

    inspectorTitle: 'நடப்பு வியாபார ஆய்வு',
    inspectorSubtitle:
      'மாற்ற எந்தப் புலத்தையும் தட்டவும் அல்லது "Rate 1150 kar do" எனப் பேசவும்.',
    clearBtn: 'அழி',
    clarificationTitle: 'விவரம் குறைவு — சேமிப்பது நிறுத்தப்பட்டது',
    speakPromptBtn: 'குறிப்பு கேள்',
    preparingShort: 'தயாராகிறது...',
    preparingVoice: 'குரல் தயாராகிறது...',
    partyNameLabel: 'விவசாயி / பார்ட்டி பெயர்',
    partyNamePlaceholder: 'எ.கா., முருகன்',
    requiredTag: 'அவசியம்',
    partyRoleLabel: 'பங்கு வகை',
    roleKisanLabel: 'விவசாயி / கிசான்',
    roleBuyerLabel: 'வாங்குபவர் / வியாபாரி',
    qtyUnitLabel: 'அளவு & அலகு',
    qtyPlaceholder: 'அளவு',
    commodityLabel: 'பயிர் / பொருள்',
    commodityPlaceholder: 'வெங்காயம், மிளகாய், தக்காளி...',
    ratePerLabel: 'விலை ஒரு',
    missingRateTag: 'விலை இல்லை',
    commissionLabel: 'கமிஷன் (%)',
    cashPaidLabel: 'ரொக்கம் கொடுத்தது (₹)',
    grossAmountLabel: 'மொத்த தொகை',
    commissionShortLabel: 'கமிஷன்',
    netPayableLabel: 'நிகர தொகை',
    baakiUdhaarLabel: 'பாக்கி கடன்',
    readBackBtn: 'குரல் கேள்',
    stopVoiceBtn: 'குரல் நிறுத்து',
    savingEntryBtn: 'சேமிக்கிறது...',
    resolveFieldsBtn: 'சேமிக்க விடுபட்ட புலங்களை நிரப்பவும்',
    confirmSaveBtn: 'உறுதி செய்து கணக்கில் சேமி',

    pattiTitle: 'வாட்ஸ்அப் பட்டி முன்னோட்டம்',
    pattiSavedSlipPrefix: 'சேமித்த சீட்டு',
    pattiActiveDraftPrefix: 'நடப்பு வரைவு',
    pattiActiveDraftDefault: 'நடப்பு வரைவு முன்னோட்டம்',
    backToDraftBtn: 'வரைவுக்குத் திரும்பு',
    copyPattiBtn: 'வாட்ஸ்அப் பட்டி நகலெடு',
    copiedPattiBtn: 'பட்டி நகலெடுக்கப்பட்டது',
    shareWhatsAppBtn: 'வாட்ஸ்அப்பில் பகிர்',
    readPattiBtn: 'பட்டி கேள்',
    clipboardBlockedError: 'உலாவி நகலெடுப்பதைத் தடுத்தது. உரையைத் தேர்ந்தெடுத்து நகலெடுக்கவும்.',

    ledgerTitle: 'உறுதி செய்யப்பட்ட மண்டி கணக்கு',
    ledgerPersistedPrefix: 'உள்ளூரில் பாதுகாப்பாகச் சேமிக்கப்பட்டது',
    recordSingular: 'பதிவு',
    recordPlural: 'பதிவுகள்',
    filterAll: 'அனைத்தும்',
    filterUdhaar: 'பாக்கி உள்ளவை',
    filterSettled: 'தீர்ந்தவை',
    downloadCsvBtn: 'CSV பதிவிறக்கு',
    searchPlaceholder: 'பெயர், பொருள் அல்லது சீட்டு எண்ணைத் தேடுங்கள்...',
    noMatchesTitle: 'பொருத்தமான மண்டி பரிவர்த்தனைகள் இல்லை.',
    noMatchesEmptyHint: 'முதல் வியாபாரத்தைப் பதிவு செய்யப் பேசுங்கள் அல்லது மாதிரியைத் தட்டவும்.',
    noMatchesFilterHint: 'பிற பதிவுகளைப் பார்க்க தேடல் அல்லது வடிகட்டியை மாற்றவும்.',
    netPrefix: 'நிகர',
    baakiUdhaarPrefix: 'பாக்கி கடன்',
    paidPrefix: 'செலுத்தியது',
    settledLabel: 'தீர்ந்தது',
    cashPaidPrefix: 'ரொக்கம்',
    pattiBtn: 'பட்டி',
    settleUdhaarBtn: 'பாக்கி தீர்',

    fieldPartyName: 'விவசாயி / பார்ட்டி பெயர்',
    fieldQuantity: 'அளவு',
    fieldRatePer: 'விலை ஒரு',
    clarificationMissingPrefix: 'விடுபட்ட விவரம்:',
    clarificationPaused: 'நிரப்பும் வரை சேமிப்பது நிறுத்தப்பட்டுள்ளது.',
    clarificationRateHint: 'எ.கா. "Rate 850 kar do" எனச் சொல்லுங்கள் அல்லது கீழே விலையை உள்ளிடவும்.',
    clarificationQtyHint: 'அளவைச் சொல்லுங்கள் அல்லது கீழே உள்ளிடவும்.',
    clarificationPartyHint: 'பெயரைச் சொல்லுங்கள் அல்லது கீழே தட்டச்சு செய்யவும்.',
    clarificationMultiHint: 'சேமிக்கும் முன் ஆரஞ்சு நிறப் புலங்களை நிரப்பவும்.',

    aboutKicker: 'VaniTally பற்றி · குரல் மண்டி கணக்கு',
    aboutHeroTitle: 'இந்திய வேளாண் மண்டிகளுக்கான குரல் வழி கணக்குப் புத்தகம்',
    aboutHeroBody:
      'VaniTally அன்றாடப் பேச்சு மொழி மொத்த வியாபாரங்களை நொடிகளில் துல்லியமான டிஜிட்டல் பில்களாகவும் வாட்ஸ்அப் பட்டி ரசீதுகளாகவும் மாற்றுகிறது. பரபரப்பான ஏல மண்டியில் காகிதத்தில் எழுதாமல், உங்கள் மொழியில் பேசி உடனே கணக்கை உறுதி செய்யலாம்.',
    aboutHighlight1Title: '8 இந்திய மொழிகள்',
    aboutHighlight1Body:
      'இந்தி, தெலுங்கு, கன்னடம், தமிழ், மலையாளம், குஜராத்தி, மராத்தி மற்றும் இந்திய ஆங்கிலப் பேச்சு & எழுத்துக்களைப் புரிந்துகொள்ளும்.',
    aboutHighlight2Title: 'இயல்பான மனிதக் குரல் உறுதிப்பாடு',
    aboutHighlight2Body:
      'நிகரத் தொகை மற்றும் பாக்கி கடனைத் தெளிவான மனிதக் குரலில் வாசித்துக் காட்டும்; விவசாயியும் முகவர் இருவரும் எளிதாகச் சரிபார்க்கலாம்.',
    aboutHighlight3Title: 'துல்லியமான கணக்கீடு',
    aboutHighlight3Body:
      'மொத்த ரூபாய், கமிஷன் மற்றும் பாக்கித் தொகை துல்லியமாகக் கணக்கிடப்படும்; முக்கிய எண் விடுபட்டால் சேமிப்பது தடுக்கப்படும்.',
    aboutChallengeKicker: 'தினசரி சவால்',
    aboutChallengeTitle: 'பழைய மண்டி கணக்கு முறையில் ஏன் சிக்கல் வருகிறது',
    aboutChallengePoints: [
      'ஏலம் வேகமாக நடக்கும் — மூட்டைகளை எடை போடும் போது தட்டச்சு செய்வது சிரமம்.',
      'கையால் எழுதிய சீட்டுகள் தொலைந்து போகலாம் அல்லது கமிஷன், ரொக்கம் குறித்துக் குழப்பம் ஏற்படும்.',
      'இரவில் பல விவசாயிகளின் பாக்கி கணக்கைத் தனியாகக் கூட்டுவதற்கு மணிநேரம் ஆகும்.',
    ],
    aboutSolutionKicker: 'VaniTally தீர்வு',
    aboutSolutionTitle: 'மண்டி முகவர்கள் பேசும் விதத்திற்கேற்ப உருவாக்கப்பட்டது',
    aboutSolutionPoints: [
      'மூட்டை, வெங்காயம், விவசாயி, விலை, கமிஷன் போன்ற உள்ளூர் சொற்களுடன் முழு வியாபாரத்தையும் ஒரே மூச்சில் பேசுங்கள்.',
      'மற்ற விவரங்களை அழிக்காமல் குரல் மூலமாகவே விலை அல்லது ரொக்கத்தை மாற்றவும்.',
      'உடனடியாக வாட்ஸ்அப் பட்டி உருவாக்கி, அன்றாட மொத்த வணிகம், ரொக்கம் மற்றும் பாக்கியை நேரடியாகப் பாருங்கள்.',
    ],
    aboutStepsKicker: '4 எளிய படிகள்',
    aboutStepsTitle: 'குரலிலிருந்து வாட்ஸ்அப் பட்டி வரை செயல்முறை',
    aboutSteps: [
      {
        title: 'வியாபாரம் பேசுங்கள் அல்லது மாதிரி தட்டவும்',
        body: 'மொழியைத் தேர்ந்தெடுத்து விவசாயி பெயர், மூட்டைகள், பயிர், விலை, கமிஷன் மற்றும் ரொக்கம் சொல்லுங்கள்.',
      },
      {
        title: 'தானியங்கி பாதுகாப்பு & உடனடி திருத்தம்',
        body: 'விலை போன்ற முக்கிய தகவல் விடுபட்டால் ஆரஞ்சு நிறத்தில் காட்டி சேமிப்பதை நிறுத்தும்; பேசித் திருத்தலாம்.',
      },
      {
        title: 'தெளிவான மனிதக் குரலில் வாசிப்பு',
        body: 'மொத்தம், கமிஷன், நிகரத் தொகை மற்றும் பாக்கியை இயல்பான குரலில் கேட்டு உறுதி செய்யுங்கள்.',
      },
      {
        title: 'சேமித்து வாட்ஸ்அப் பட்டி பகிருங்கள்',
        body: 'கணக்கில் சேமித்து வாட்ஸ்அப் பட்டி அனுப்புங்கள், ஒரே தட்டில் பாக்கியைத் தீருங்கள் அல்லது CSV பதிவிறக்குங்கள்.',
      },
    ],
    aboutLangTitle: 'ஆதரிக்கப்படும் மொழிகள் & மாதிரி வாக்கியங்கள்',
    aboutLangSubtitle: 'ஆங்கில எழுத்து (தங்லீஷ்) மற்றும் இந்திய எழுத்துமுறை இரண்டிலும் செயல்படும்.',
    aboutGlossaryTitle: 'மண்டி சொற்களின் எளிய விளக்கம்',
    aboutGlossarySubtitle: 'செயலியில் உள்ள முக்கிய சந்தைச் சொற்களின் அர்த்தம் இங்கே.',
    aboutGlossary: [
      {
        term: 'மண்டி (Mandi)',
        meaning: 'விவசாயிகள் வெங்காயம், மிளகாய், தக்காளி, நெல், மஞ்சள் போன்ற விளைபொருட்களை மொத்தமாக விற்கும் வேளாண் சந்தை.',
      },
      {
        term: 'ஆடத்தியா / கமிஷன் முகவர்',
        meaning: 'விவசாயிகளுக்கும் மொத்த வியாபாரிகளுக்கும் இடையே விற்பனை நடத்தி கணக்குப் பட்டி வழங்கும் முகவர்.',
      },
      {
        term: 'பட்டி (Patti)',
        meaning: 'அளவு, விலை, மொத்த மதிப்பு, கமிஷன், நிகரத் தொகை, ரொக்கம் மற்றும் பாக்கி அடங்கிய விற்பனை ரசீது.',
      },
      {
        term: 'உதார் / பாக்கி கடன்',
        meaning: 'நிகரத் தொகையில் செலுத்திய ரொக்கத்தைக் கழித்த பின் மீதமுள்ள நிலுவைத் தொகை.',
      },
    ],
    aboutFooterPrompt: 'நீங்களே முயற்சிக்கத் தயாரா? குரல் மேசையில் மாதிரியைத் தட்டவும் அல்லது பேசுங்கள்.',
    backToDeskBtn: 'மண்டி மேசைக்குத் திரும்பு',
  },

  'ml-IN': {
    navVoiceDesk: 'വോയ്‌സ് ഡെസ്ക്',
    navActiveDeal: 'നിലവിലെ ഡീൽ',
    navWhatsAppPatti: 'വാട്ട്‌സ്ആപ്പ് പട്ടി',
    navMandiLedger: 'മണ്ടി കണക്ക്',
    navAbout: 'കുറിച്ച്',
    navLedgerDesk: 'മണ്ടി ഡെസ്ക്',
    openDesk: 'ഡെസ്ക് തുറക്കുക',
    resetDemo: 'ഡെമോ റീസെറ്റ്',
    resetting: 'റീസെറ്റ് ചെയ്യുന്നു...',
    interfaceLanguageLabel: 'ആപ്പ് ഭാഷ',
    howItWorksLink: 'VaniTally എങ്ങനെ പ്രവർത്തിക്കുന്നു',
    mobileTabVoice: 'ശബ്ദം',
    mobileTabPatti: 'പട്ടി',
    mobileTabLedger: 'കണക്ക്',
    mobileTabAbout: 'കുറിച്ച്',

    deskTitle: 'മണ്ടി വോയ്‌സ് കണക്കും പട്ടി ഡെസ്കും',
    deskSubtitle:
      'കമ്മീഷൻ ഏജന്റുമാർക്കായി സംസാരിച്ച് കണക്ക് രേഖപ്പെടുത്താം — ഹിന്ദി, തെലുങ്ക്, കന്നഡ, തമിഴ്, മലയാളം, ഗുജറാത്തി, മറാത്തി & ഇംഗ്ലീഷ്.',

    kpiTotalVolume: 'ആകെ മണ്ടി വ്യാപാരം',
    kpiCashCollected: 'ലഭിച്ച പണം',
    kpiPendingUdhaar: 'ബാക്കി കടം',
    kpiCommission: 'കമ്മീഷൻ വരുമാനം',
    kpiDealSingular: 'ഡീൽ',
    kpiDealPlural: 'ഡീലുകൾ',
    kpiConfirmedSuffix: 'രേഖപ്പെടുത്തി',
    kpiCashSub: 'കൗണ്ടറിൽ നൽകിയ പണം',
    kpiUdhaarPendingSub: 'ഇനിയും നൽകാനുള്ള ബാക്കി',
    kpiUdhaarSettledSub: 'എല്ലാ കണക്കുകളും തീർത്തു',
    kpiCommissionSub: 'മണ്ടി ഏജന്റ് ഫീസ്',

    voiceTitle: 'സംസാരിച്ച് ഇടപാട് രേഖപ്പെടുത്തുക',
    voiceSubtitle: 'നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുത്ത് ഇടപാടോ മാറ്റമോ സംസാരിക്കുക.',
    voiceLangAria: 'സംസാര ഭാഷ തിരഞ്ഞെടുക്കുക',
    pushToTalk: 'സംസാരിക്കാൻ അമർത്തുക',
    listeningStop: 'കേൾക്കുന്നു — നിർത്തുക',
    transcriptPlaceholder: 'അല്ലെങ്കിൽ ഇവിടെ മണ്ടി ഇടപാട് ടൈപ്പ് ചെയ്യുക...',
    parseBtn: 'വിശകലനം',
    speechUnsupportedHint:
      'ഈ ബ്രൗസറിൽ വോയ്‌സ് പിന്തുണയില്ല; താഴെ ടൈപ്പ് ചെയ്യുകയോ സാമ്പിൾ ബട്ടൺ അമർത്തുകയോ ചെയ്യുക.',
    micDeniedError:
      'മൈക്രോഫോൺ അനുമതി ലഭിച്ചില്ല. അനുമതി നൽകുക അല്ലെങ്കിൽ താഴെയുള്ള സാമ്പിളുകൾ പരീക്ഷിക്കുക.',
    micNoSpeechError: 'ശബ്ദം കേട്ടില്ല. മൈക്ക് അമർത്തി വ്യക്തമായി സംസാരിക്കുക.',
    micGenericError: 'വോയ്‌സ് പിശക്. ടൈപ്പ് ചെയ്യുകയോ സാമ്പിളുകൾ ഉപയോഗിക്കുകയോ ചെയ്യാം.',
    micStartFailedError: 'മൈക്ക് തുടങ്ങാനായില്ല. Chrome/Edge അല്ലെങ്കിൽ സാമ്പിൾ ബട്ടണുകൾ ഉപയോഗിക്കുക.',
    coreSamplesHeading: 'പ്രധാന ടെസ്റ്റ് ഇടപാടുകൾ (മൈക്ക് ആവശ്യമില്ല)',
    regionalSamplesHeading: 'പ്രാദേശിക മണ്ടി സാമ്പിളുകൾ (ടാപ്പ് ചെയ്യുക)',
    selectedLabel: 'തിരഞ്ഞെടുത്തു',
    sampleHinglishLabel: 'ഹിംഗ്ലീഷ് ഡീൽ',
    sampleTeluguLabel: 'തെലുങ്ക്-ഇംഗ്ലീഷ് ഡീൽ',
    sampleMissingRateLabel: 'വിലയില്ലാത്ത ഡീൽ',
    sampleInlineEditLabel: 'വേഗത്തിലുള്ള തിരുത്തൽ',
    sampleHintGuardrail: 'സുരക്ഷാ പരിശോധന',
    sampleHintUpdatesRate: 'വില മാറ്റും',

    feedbackInlineUpdate: 'പഴയ വിവരങ്ങൾ മായ്ക്കാതെ പുതിയ മാറ്റം മാത്രം അപ്ഡേറ്റ് ചെയ്തു.',
    feedbackPartialDeal: 'ഭാഗിക ഇടപാട് — വിട്ടുപോയ പ്രധാന വിവരങ്ങൾ ഓറഞ്ച് നിറത്തിൽ കാണിക്കുന്നു.',
    feedbackParsedClean: 'ഇടപാട് കൃത്യമായി വായിച്ചു. തുക പരിശോധിച്ച് സേവ് ചെയ്യുക.',
    feedbackSavedPrefix: 'സേവ് ചെയ്തു',
    feedbackSavedSuffix: 'വാട്ട്‌സ്ആപ്പ് പട്ടി കോപ്പി ചെയ്യാൻ തയ്യാറാണ്.',
    feedbackDemoRestored: 'ഡെമോ മണ്ടി കണക്ക് സാമ്പിൾ വിവരങ്ങളിലേക്ക് പുനഃസ്ഥാപിച്ചു.',

    inspectorTitle: 'നിലവിലെ ഡീൽ പരിശോധന',
    inspectorSubtitle:
      'തിരുത്താൻ ഏതെങ്കിലും ബോക്സ് ടാപ്പ് ചെയ്യുക അല്ലെങ്കിൽ "Rate 1150 kar do" എന്ന് പറയുക.',
    clearBtn: 'മായ്ക്കുക',
    clarificationTitle: 'വിവരങ്ങൾ അപൂർണ്ണം — സേവ് നിർത്തിവച്ചു',
    speakPromptBtn: 'സൂചന കേൾക്കുക',
    preparingShort: 'തയ്യാറാകുന്നു...',
    preparingVoice: 'ശബ്ദം തയ്യാറാകുന്നു...',
    partyNameLabel: 'കർഷകൻ / പാർട്ടി പേര്',
    partyNamePlaceholder: 'ഉദാ., തോമസ്',
    requiredTag: 'ആവശ്യമാണ്',
    partyRoleLabel: 'പാർട്ടി വിഭാഗം',
    roleKisanLabel: 'കർഷകൻ / കിസാൻ',
    roleBuyerLabel: 'വാങ്ങുന്നയാൾ / വ്യാപാരി',
    qtyUnitLabel: 'അളവും യൂണിറ്റും',
    qtyPlaceholder: 'അളവ്',
    commodityLabel: 'വിള / ഉൽപ്പന്നം',
    commodityPlaceholder: 'ഉള്ളി, മുളക്, തക്കാളി...',
    ratePerLabel: 'വില ഓരോ',
    missingRateTag: 'വിലയില്ല',
    commissionLabel: 'കമ്മീഷൻ (%)',
    cashPaidLabel: 'നൽകിയ പണം (₹)',
    grossAmountLabel: 'ആകെ തുക',
    commissionShortLabel: 'കമ്മീഷൻ',
    netPayableLabel: 'നൽകേണ്ട തുക',
    baakiUdhaarLabel: 'ബാക്കി കടം',
    readBackBtn: 'കേട്ടു പരിശോധിക്കുക',
    stopVoiceBtn: 'ശബ്ദം നിർത്തുക',
    savingEntryBtn: 'സേവ് ചെയ്യുന്നു...',
    resolveFieldsBtn: 'സേവ് ചെയ്യാൻ വിട്ടുപോയ വിവരങ്ങൾ പൂരിപ്പിക്കുക',
    confirmSaveBtn: 'ഉറപ്പിച്ച് കണക്കിൽ സേവ് ചെയ്യുക',

    pattiTitle: 'വാട്ട്‌സ്ആപ്പ് പട്ടി പ്രിവ്യൂ',
    pattiSavedSlipPrefix: 'സേവ് ചെയ്ത സ്ലിപ്പ്',
    pattiActiveDraftPrefix: 'നിലവിലെ ഡ്രാഫ്റ്റ്',
    pattiActiveDraftDefault: 'നിലവിലെ ഡ്രാഫ്റ്റ് പ്രിവ്യൂ',
    backToDraftBtn: 'ഡ്രാഫ്റ്റിലേക്ക് മടങ്ങുക',
    copyPattiBtn: 'വാട്ട്‌സ്ആപ്പ് പട്ടി കോപ്പി',
    copiedPattiBtn: 'പട്ടി കോപ്പി ചെയ്തു',
    shareWhatsAppBtn: 'വാട്ട്‌സ്ആപ്പിൽ അയക്കുക',
    readPattiBtn: 'പട്ടി കേൾക്കുക',
    clipboardBlockedError: 'ബ്രൗസർ കോപ്പി തടഞ്ഞു. ടെക്സ്റ്റ് തിരഞ്ഞെടുത്ത് കോപ്പി ചെയ്യുക.',

    ledgerTitle: 'ഉറപ്പിച്ച മണ്ടി കണക്ക്',
    ledgerPersistedPrefix: 'ലോക്കലായി സുരക്ഷിതമാക്കിയിരിക്കുന്നു',
    recordSingular: 'രേഖ',
    recordPlural: 'രേഖകൾ',
    filterAll: 'എല്ലാം',
    filterUdhaar: 'ബാക്കിയുള്ളവ',
    filterSettled: 'തീർത്തവ',
    downloadCsvBtn: 'CSV ഡൗൺലോഡ്',
    searchPlaceholder: 'പേര്, ഉൽപ്പന്നം അല്ലെങ്കിൽ സ്ലിപ്പ് നമ്പർ തിരയുക...',
    noMatchesTitle: 'പൊരുത്തപ്പെടുന്ന മണ്ടി ഇടപാടുകൾ കണ്ടെത്തിയില്ല.',
    noMatchesEmptyHint: 'ആദ്യ ഇടപാട് രേഖപ്പെടുത്താൻ സംസാരിക്കുകയോ സാമ്പിൾ ടാപ്പ് ചെയ്യുകയോ ചെയ്യുക.',
    noMatchesFilterHint: 'മറ്റ് രേഖകൾ കാണാൻ തിരയൽ അല്ലെങ്കിൽ ഫിൽട്ടർ മാറ്റുക.',
    netPrefix: 'ആകെ',
    baakiUdhaarPrefix: 'ബാക്കി കടം',
    paidPrefix: 'നൽകിയത്',
    settledLabel: 'തീർത്തു',
    cashPaidPrefix: 'നൽകിയ പണം',
    pattiBtn: 'പട്ടി',
    settleUdhaarBtn: 'ബാക്കി തീർക്കുക',

    fieldPartyName: 'കർഷകൻ / പാർട്ടി പേര്',
    fieldQuantity: 'അളവ്',
    fieldRatePer: 'വില ഓരോ',
    clarificationMissingPrefix: 'വിട്ടുപോയ വിവരങ്ങൾ:',
    clarificationPaused: 'പൂരിപ്പിക്കുന്നത് വരെ സേവ് നിർത്തിവച്ചിരിക്കുന്നു.',
    clarificationRateHint: 'ഉദാ. "Rate 850 kar do" എന്ന് പറയുക അല്ലെങ്കിൽ താഴെ വില നൽകുക.',
    clarificationQtyHint: 'അളവ് പറയുക അല്ലെങ്കിൽ താഴെ നൽകുക.',
    clarificationPartyHint: 'പേര് പറയുക അല്ലെങ്കിൽ താഴെ ടൈപ്പ് ചെയ്യുക.',
    clarificationMultiHint: 'സേവ് ചെയ്യുന്നതിന് മുമ്പ് ഓറഞ്ച് നിറത്തിലുള്ള വിവരങ്ങൾ പൂരിപ്പിക്കുക.',

    aboutKicker: 'VaniTally-യെ കുറിച്ച് · വോയ്‌സ് മണ്ടി കണക്ക്',
    aboutHeroTitle: 'ഇന്ത്യൻ കാർഷിക മണ്ടികൾക്കായി സംസാരിച്ച് സൂക്ഷിക്കുന്ന കണക്കുപുസ്തകം',
    aboutHeroBody:
      'VaniTally ദൈനംദിന സംസാരത്തിലൂടെ പറയുന്ന മൊത്തവ്യാപാര ഇടപാടുകളെ നിമിഷങ്ങൾക്കുള്ളിൽ കൃത്യമായ ഡിജിറ്റൽ ബില്ലുകളും വാട്ട്‌സ്ആപ്പ് പട്ടി രസീതുകളുമാക്കി മാറ്റുന്നു. തിരക്കേറിയ ലേലസ്ഥലത്ത് കടലാസിൽ എഴുതുന്നതിന് പകരം സ്വന്തം ഭാഷയിൽ സംസാരിച്ച് കണക്ക് ഉറപ്പിക്കാം.',
    aboutHighlight1Title: '8 ഇന്ത്യൻ ഭാഷകൾ',
    aboutHighlight1Body:
      'ഹിന്ദി, തെലുങ്ക്, കന്നഡ, തമിഴ്, മലയാളം, ഗുജറാത്തി, മറാത്തി, ഇന്ത്യൻ ഇംഗ്ലീഷ് എന്നിവയിലെ സംസാരവും ലിപിയും മനസ്സിലാക്കുന്നു.',
    aboutHighlight2Title: 'സ്വാഭാവിക മനുഷ്യശബ്ദത്തിൽ സ്ഥിരീകരണം',
    aboutHighlight2Body:
      'അന്തിമ തുകയും ബാക്കി കടവും വ്യക്തമായ മനുഷ്യശബ്ദത്തിൽ വായിച്ചു കേൾപ്പിക്കുന്നു; കർഷകനും ഏജന്റിനും എളുപ്പം ഉറപ്പിക്കാം.',
    aboutHighlight3Title: 'കൃത്യമായ കണക്ക്, പിഴവുകളില്ല',
    aboutHighlight3Body:
      'രൂപയുടെ കണക്കും കമ്മീഷനും ബാക്കിയും കൃത്യമായി കണക്കാക്കുന്നു; പ്രധാന സംഖ്യ വിട്ടുപോയാൽ സേവ് തടയുന്നു.',
    aboutChallengeKicker: 'ദൈനംദിന വെല്ലുവിളി',
    aboutChallengeTitle: 'പരമ്പരാഗത മണ്ടി കണക്കെഴുത്തിൽ പ്രശ്നങ്ങൾ ഉണ്ടാകുന്നത് എന്തുകൊണ്ട്',
    aboutChallengePoints: [
      'ലേലം വേഗത്തിൽ നടക്കുന്നു — ചാക്കുകൾ തൂക്കുമ്പോൾ ഫോമുകളിൽ ടൈപ്പ് ചെയ്യുന്നത് പ്രായോഗികമല്ല.',
      'കൈകൊണ്ട് എഴുതിയ രസീതുകൾ നഷ്ടപ്പെടാനും കമ്മീഷൻ, പണം എന്നിവയിൽ തർക്കങ്ങൾ ഉണ്ടാകാനും സാധ്യതയുണ്ട്.',
      'രാത്രിയിൽ നിരവധി കർഷകരുടെ ബാക്കി കണക്ക് കൈകൊണ്ട് കൂട്ടാൻ മണിക്കൂറുകൾ വേണ്ടിവരുന്നു.',
    ],
    aboutSolutionKicker: 'VaniTally പരിഹാരം',
    aboutSolutionTitle: 'മണ്ടി ഏജന്റുമാർ സംസാരിക്കുന്ന രീതിക്കനുസരിച്ച് നിർമ്മിച്ചത്',
    aboutSolutionPoints: [
      'ചാക്ക്, മുളക്, കർഷകൻ, വില, കമ്മീഷൻ തുടങ്ങിയ പ്രാദേശിക വാക്കുകൾ ഉപയോഗിച്ച് ഒറ്റശ്വാസത്തിൽ ഇടപാട് പറയുക.',
      'മറ്റ് വിവരങ്ങൾ മായ്ക്കാതെ ശബ്ദത്തിലൂടെ വിലയോ പണമോ തിരുത്തുക.',
      'ഉടൻ വാട്ട്‌സ്ആപ്പ് പട്ടി ഉണ്ടാക്കി ദിവസത്തെ ആകെ വ്യാപാരം, പണം, ബാക്കി, കമ്മീഷൻ എന്നിവ ലൈവായി കാണുക.',
    ],
    aboutStepsKicker: '4 ലളിതമായ ഘട്ടങ്ങൾ',
    aboutStepsTitle: 'ശബ്ദത്തിൽ നിന്ന് വാട്ട്‌സ്ആപ്പ് പട്ടിയിലേക്കുള്ള വഴി',
    aboutSteps: [
      {
        title: 'ഇടപാട് പറയുക അല്ലെങ്കിൽ സാമ്പിൾ ടാപ്പ് ചെയ്യുക',
        body: 'ഭാഷ തിരഞ്ഞെടുത്ത് കർഷകന്റെ പേര്, ചാക്കുകൾ, ഉൽപ്പന്നം, വില, കമ്മീഷൻ, നൽകിയ പണം എന്നിവ പറയുക.',
      },
      {
        title: 'ഓട്ടോ സുരക്ഷാ പരിശോധന & വേഗത്തിലുള്ള തിരുത്തൽ',
        body: 'വില വിട്ടുപോയാൽ ഓറഞ്ച് നിറത്തിൽ കാണിച്ച് സേവ് നിർത്തിവയ്ക്കും; സംസാരിച്ച് എളുപ്പം തിരുത്താം.',
      },
      {
        title: 'വ്യക്തമായ മനുഷ്യശബ്ദത്തിൽ വായിച്ചു കേൾപ്പിക്കൽ',
        body: 'ആകെ തുക, കമ്മീഷൻ, നൽകേണ്ട തുക, ബാക്കി എന്നിവ സ്വാഭാവിക ശബ്ദത്തിൽ കേട്ട് ഉറപ്പിക്കുക.',
      },
      {
        title: 'സേവ് ചെയ്ത് വാട്ട്‌സ്ആപ്പ് പട്ടി അയക്കുക',
        body: 'കണക്കിൽ സേവ് ചെയ്യുക, വാട്ട്‌സ്ആപ്പ് പട്ടി പങ്കിടുക, ഒറ്റ ടാപ്പിൽ ബാക്കി തീർക്കുക അല്ലെങ്കിൽ CSV ഡൗൺലോഡ് ചെയ്യുക.',
      },
    ],
    aboutLangTitle: 'പിന്തുണയുള്ള ഭാഷകളും ഉദാഹരണങ്ങളും',
    aboutLangSubtitle: 'ഇംഗ്ലീഷ് അക്ഷരങ്ങളിലും പ്രാദേശിക ഇന്ത്യൻ ലിപികളിലും പ്രവർത്തിക്കുന്നു.',
    aboutGlossaryTitle: 'മണ്ടി വാക്കുകളുടെ ലളിതമായ അർത്ഥം',
    aboutGlossarySubtitle: 'ആപ്പിൽ ഉപയോഗിക്കുന്ന പ്രധാന വിപണി വാക്കുകളുടെ അർത്ഥം ഇവിടെ കാണാം.',
    aboutGlossary: [
      {
        term: 'മണ്ടി (Mandi)',
        meaning: 'കർഷകർ ഉള്ളി, മുളക്, തക്കാളി, നെല്ല്, മഞ്ഞൾ തുടങ്ങിയ വിളകൾ മൊത്തമായി വിൽക്കുന്ന കാർഷിക വിപണി.',
      },
      {
        term: 'ആഢതിയ / കമ്മീഷൻ ഏജന്റ്',
        meaning: 'കർഷകർക്കും മൊത്തവ്യാപാരികൾക്കും ഇടയിൽ വിൽപ്പന നടത്തി കണക്കുപട്ടി നൽകുന്ന ഏജന്റ്.',
      },
      {
        term: 'പട്ടി (Patti)',
        meaning: 'അളവ്, വില, ആകെ തുക, കമ്മീഷൻ, നൽകേണ്ട തുക, പണം, ബാക്കി എന്നിവ കാണിക്കുന്ന രസീത്.',
      },
      {
        term: 'ഉധാർ / ബാക്കി കടം',
        meaning: 'നൽകേണ്ട തുകയിൽ നിന്ന് നൽകിയ പണം കുറച്ചതിനുശേഷമുള്ള ബാക്കി തുക.',
      },
    ],
    aboutFooterPrompt: 'സ്വയം പരീക്ഷിക്കാൻ തയ്യാറാണോ? വോയ്‌സ് ഡെസ്കിൽ ഒരു സാമ്പിൾ ടാപ്പ് ചെയ്യുകയോ സംസാരിക്കുകയോ ചെയ്യുക.',
    backToDeskBtn: 'മണ്ടി ഡെസ്കിലേക്ക് മടങ്ങുക',
  },

  'gu-IN': {
    navVoiceDesk: 'વૉઇસ ડેસ્ક',
    navActiveDeal: 'સક્રિય સોદો',
    navWhatsAppPatti: 'વૉટ્સઍપ પટ્ટી',
    navMandiLedger: 'મંડી ખાતું',
    navAbout: 'માહિતી',
    navLedgerDesk: 'મંડી ડેસ્ક',
    openDesk: 'ડેસ્ક ખોલો',
    resetDemo: 'ડેમો રીસેટ',
    resetting: 'રીસેટ થાય છે...',
    interfaceLanguageLabel: 'ઍપ ભાષા',
    howItWorksLink: 'VaniTally કેવી રીતે કામ કરે છે',
    mobileTabVoice: 'અવાજ',
    mobileTabPatti: 'પટ્ટી',
    mobileTabLedger: 'ખાતું',
    mobileTabAbout: 'માહિતી',

    deskTitle: 'મંડી વૉઇસ ખાતું અને પટ્ટી ડેસ્ક',
    deskSubtitle:
      'દલાલો માટે બોલીને હિસાબ — હિન્દી, તેલુગુ, કન્નડ, તમિલ, મલયાલમ, ગુજરાતી, મરાઠી અને અંગ્રેજી.',

    kpiTotalVolume: 'કુલ મંડી વેપાર',
    kpiCashCollected: 'રોકડ વસૂલાત',
    kpiPendingUdhaar: 'બાકી ઉધાર',
    kpiCommission: 'દલાલી કમિશન',
    kpiDealSingular: 'સોદો',
    kpiDealPlural: 'સોદા',
    kpiConfirmedSuffix: 'નોંધાયેલ',
    kpiCashSub: 'કાઉન્ટર પર રોકડ જમા',
    kpiUdhaarPendingSub: 'સોદાઓ પર બાકી રકમ',
    kpiUdhaarSettledSub: 'બધા ખાતા ચૂકતે',
    kpiCommissionSub: 'કુલ દલાલી ફી',

    voiceTitle: 'બોલીને સોદો નોંધો',
    voiceSubtitle: 'તમારી ભાષા પસંદ કરો અને સોદો અથવા ફેરફાર બોલો.',
    voiceLangAria: 'અવાજની ભાષા પસંદ કરો',
    pushToTalk: 'બોલવા માટે દબાવો',
    listeningStop: 'સાંભળે છે — રોકો',
    transcriptPlaceholder: 'અથવા અહીં મંડી સોદો લખો / પેસ્ટ કરો...',
    parseBtn: 'સમજો',
    speechUnsupportedHint:
      'આ બ્રાઉઝરમાં માઇક સપોર્ટ નથી; નીચે ટાઇપ કરો અથવા સેમ્પલ બટન દબાવો.',
    micDeniedError:
      'માઇકની પરવાનગી નથી. પરવાનગી આપો અથવા નીચેના સેમ્પલ સોદા અજમાવો.',
    micNoSpeechError: 'અવાજ સંભળાયો નહીં. માઇક દબાવીને સ્પષ્ટ બોલો.',
    micGenericError: 'વૉઇસ ભૂલ. તમે ટાઇપ કરી શકો છો અથવા સેમ્પલ સોદા વાપરી શકો છો.',
    micStartFailedError: 'માઇક શરૂ થઈ શક્યું નહીં. Chrome/Edge અથવા સેમ્પલ બટન વાપરો.',
    coreSamplesHeading: 'મુખ્ય ટેસ્ટ સોદા (માઇક વગર)',
    regionalSamplesHeading: 'પ્રાદેશિક મંડી સેમ્પલ (ટૅપ કરો)',
    selectedLabel: 'પસંદ',
    sampleHinglishLabel: 'હિંગ્લિશ સોદો',
    sampleTeluguLabel: 'તેલુગુ-અંગ્રેજી સોદો',
    sampleMissingRateLabel: 'ભાવ વગરનો સોદો',
    sampleInlineEditLabel: 'તરત સુધારો',
    sampleHintGuardrail: 'સુરક્ષા તપાસ',
    sampleHintUpdatesRate: 'ભાવ બદલાશે',

    feedbackInlineUpdate: 'જૂની વિગતો કાઢ્યા વગર માત્ર નવો ફેરફાર અપડેટ થયો.',
    feedbackPartialDeal: 'અધૂરો સોદો નોંધાયો — બાકી જરૂરી બોક્સ નારંગી રંગમાં છે.',
    feedbackParsedClean: 'સોદો સરસ રીતે વંચાયો. કુલ તપાસીને સેવ કરો.',
    feedbackSavedPrefix: 'સેવ થયું',
    feedbackSavedSuffix: 'વૉટ્સઍપ પટ્ટી કૉપી કરવા માટે તૈયાર છે.',
    feedbackDemoRestored: 'ડેમો મંડી ખાતું સેમ્પલ એન્ટ્રી સાથે ફરી શરૂ થયું.',

    inspectorTitle: 'સક્રિય સોદાની તપાસ',
    inspectorSubtitle:
      'ફેરફાર કરવા કોઈપણ બોક્સ ટૅપ કરો અથવા "Rate 1150 kar do" બોલો.',
    clearBtn: 'સાફ કરો',
    clarificationTitle: 'વિગત અધૂરી — સેવ રોકવામાં આવ્યું છે',
    speakPromptBtn: 'સૂચના સાંભળો',
    preparingShort: 'તૈયાર થાય છે...',
    preparingVoice: 'અવાજ તૈયાર થાય છે...',
    partyNameLabel: 'પાર્ટી / ખેડૂતનું નામ',
    partyNamePlaceholder: 'દા.ત., પટેલ',
    requiredTag: 'જરૂરી',
    partyRoleLabel: 'પાર્ટી પ્રકાર',
    roleKisanLabel: 'ખેડૂત / કિસાન',
    roleBuyerLabel: 'ખરીદનાર / વેપારી',
    qtyUnitLabel: 'જથ્થો અને એકમ',
    qtyPlaceholder: 'જથ્થો',
    commodityLabel: 'પાક / માલ',
    commodityPlaceholder: 'ડુંગળી, મરચા, ટામેટા...',
    ratePerLabel: 'ભાવ પ્રતિ',
    missingRateTag: 'ભાવ નથી',
    commissionLabel: 'કમિશન (%)',
    cashPaidLabel: 'રોકડા આપ્યા (₹)',
    grossAmountLabel: 'કુલ રકમ',
    commissionShortLabel: 'કમિશન',
    netPayableLabel: 'ચોખ્ખી રકમ',
    baakiUdhaarLabel: 'બાકી ઉધાર',
    readBackBtn: 'સાંભળીને તપાસો',
    stopVoiceBtn: 'અવાજ રોકો',
    savingEntryBtn: 'સેવ થાય છે...',
    resolveFieldsBtn: 'સેવ કરવા માટે બાકી બોક્સ ભરો',
    confirmSaveBtn: 'પાકું કરો અને ખાતામાં સેવ કરો',

    pattiTitle: 'વૉટ્સઍપ પટ્ટી પ્રિવ્યૂ',
    pattiSavedSlipPrefix: 'સેવ કરેલી ચિઠ્ઠી',
    pattiActiveDraftPrefix: 'સક્રિય ડ્રાફ્ટ',
    pattiActiveDraftDefault: 'સક્રિય ડ્રાફ્ટ પ્રિવ્યૂ',
    backToDraftBtn: 'ડ્રાફ્ટ પર પાછા',
    copyPattiBtn: 'વૉટ્સઍપ પટ્ટી કૉપી કરો',
    copiedPattiBtn: 'પટ્ટી કૉપી થઈ ગઈ',
    shareWhatsAppBtn: 'વૉટ્સઍપ પર મોકલો',
    readPattiBtn: 'પટ્ટી સાંભળો',
    clipboardBlockedError: 'બ્રાઉઝરે કૉપી રોક્યું છે. ટેક્સ્ટ પસંદ કરીને કૉપી કરો.',

    ledgerTitle: 'પાકું મંડી ખાતું',
    ledgerPersistedPrefix: 'લોકલ સ્ટોરેજમાં સુરક્ષિત',
    recordSingular: 'નોંધ',
    recordPlural: 'નોંધો',
    filterAll: 'બધા',
    filterUdhaar: 'ઉધાર બાકી',
    filterSettled: 'ચૂકતે',
    downloadCsvBtn: 'CSV ડાઉનલોડ',
    searchPlaceholder: 'નામ, માલ અથવા સ્લિપ નંબર શોધો...',
    noMatchesTitle: 'કોઈ મળતો મંડી સોદો મળ્યો નથી.',
    noMatchesEmptyHint: 'પ્રથમ સોદો નોંધવા બોલો અથવા સેમ્પલ બટન દબાવો.',
    noMatchesFilterHint: 'અન્ય નોંધો જોવા શોધ અથવા ફિલ્ટર બદલો.',
    netPrefix: 'ચોખ્ખું',
    baakiUdhaarPrefix: 'બાકી ઉધાર',
    paidPrefix: 'ચૂકવેલ',
    settledLabel: 'ચૂકતે',
    cashPaidPrefix: 'રોકડ જમા',
    pattiBtn: 'પટ્ટી',
    settleUdhaarBtn: 'ઉધાર ચૂકતે કરો',

    fieldPartyName: 'ખેડૂત / પાર્ટીનું નામ',
    fieldQuantity: 'જથ્થો',
    fieldRatePer: 'ભાવ પ્રતિ',
    clarificationMissingPrefix: 'બાકી વિગત:',
    clarificationPaused: 'પૂર્ણ થાય ત્યાં સુધી સેવ રોકાયેલ છે.',
    clarificationRateHint: 'બોલો જેમ કે "Rate 850 kar do" અથવા નીચે ભાવ લખો.',
    clarificationQtyHint: 'જથ્થો બોલો અથવા નીચે લખો.',
    clarificationPartyHint: 'નામ બોલો અથવા નીચે ટાઇપ કરો.',
    clarificationMultiHint: 'સેવ કરતા પહેલા નારંગી રંગના બોક્સ ભરો.',

    aboutKicker: 'VaniTally વિશે · વૉઇસ મંડી ખાતું',
    aboutHeroTitle: 'ભારતીય કૃષિ મંડીઓ માટે બોલીને ચાલતું ડિજિટલ ખાતું',
    aboutHeroBody:
      'VaniTally રોજબરોજના બોલેલા જથ્થાબંધ સોદાઓને સેકન્ડોમાં ચોક્કસ ડિજિટલ બિલ અને વૉટ્સઍપ પટ્ટીમાં ફેરવે છે. હરાજીના ઘોંઘાટમાં કાગળ લખવાને બદલે દલાલો પોતાની ભાષામાં બોલીને તરત હિસાબ પાકો કરી શકે છે.',
    aboutHighlight1Title: '8 ભારતીય ભાષાઓ',
    aboutHighlight1Body:
      'હિન્દી, તેલુગુ, કન્નડ, તમિલ, મલયાલમ, ગુજરાતી, મરાઠી અને અંગ્રેજીની બોલી તથા લિપિ સમજે છે.',
    aboutHighlight2Title: 'સ્વાભાવિક માનવ અવાજમાં ખાતરી',
    aboutHighlight2Body:
      'ચોખ્ખી રકમ અને બાકી ઉધાર સ્પષ્ટ માનવ અવાજમાં સંભળાવે છે જેથી ખેડૂત અને દલાલ બંને ખાતરી કરી શકે.',
    aboutHighlight3Title: 'ચોક્કસ ગણિત, શૂન્ય ભૂલ',
    aboutHighlight3Body:
      'બધા રૂપિયા, કમિશન અને ઉધારની ગણતરી ચોક્કસ થાય છે અને જરૂરી આંકડો ખૂટે તો સેવ અટકાવે છે.',
    aboutChallengeKicker: 'રોજની મુશ્કેલી',
    aboutChallengeTitle: 'પરંપરાગત મંડી હિસાબમાં મુશ્કેલી કેમ આવે છે',
    aboutChallengePoints: [
      'હરાજી ઝડપથી ચાલે છે — ગૂણીઓ તોલતી વખતે ફોર્મ ટાઇપ કરવા મુશ્કેલ છે.',
      'હાથથી લખેલી ચિઠ્ઠીઓ ખોવાઈ જાય છે અથવા દલાલી અને રોકડ પર વિવાદ થાય છે.',
      'રાત્રે અનેક ખેડૂતોનું બાકી ઉધાર હાથે ગણવામાં કલાકો જાય છે.',
    ],
    aboutSolutionKicker: 'VaniTally નો ઉકેલ',
    aboutSolutionTitle: 'મંડીની બોલી અને કામકાજ પ્રમાણે બનાવેલું',
    aboutSolutionPoints: [
      'ગૂણી, ડુંગળી, ખેડૂત, ભાવ, દલાલી જેવા સ્થાનિક શબ્દો સાથે એક જ વારમાં આખો સોદો બોલો.',
      'બાકી વિગતો કાઢ્યા વગર અવાજથી જ ભાવ કે રોકડ સુધારી લો.',
      'તરત વૉટ્સઍપ પટ્ટી બનાવો અને દિવસનો કુલ વેપાર, રોકડ, ઉધાર અને કમિશન લાઇવ જુઓ.',
    ],
    aboutStepsKicker: '4 સરળ પગલાં',
    aboutStepsTitle: 'અવાજથી વૉટ્સઍપ પટ્ટી સુધીની પ્રક્રિયા',
    aboutSteps: [
      {
        title: 'સોદો બોલો અથવા સેમ્પલ દબાવો',
        body: 'ભાષા પસંદ કરો અને ખેડૂતનું નામ, ગૂણી, પાક, ભાવ, કમિશન અને રોકડા બોલો.',
      },
      {
        title: 'ઓટો સુરક્ષા તપાસ અને તરત સુધારો',
        body: 'ભાવ જેવી વિગત બાકી હોય તો નારંગી રંગમાં બતાવી સેવ અટકાવે છે; બોલીને તરત સુધારો.',
      },
      {
        title: 'સ્પષ્ટ માનવ અવાજમાં રીડ-બેક',
        body: 'કુલ રકમ, કમિશન, ચોખ્ખી રકમ અને બાકી ઉધાર સાંભળીને તરત ખાતરી કરો.',
      },
      {
        title: 'સેવ કરો, વૉટ્સઍપ પટ્ટી મોકલો અને ઉધાર સાચવો',
        body: 'ખાતામાં સેવ કરો, વૉટ્સઍપ પટ્ટી શેર કરો, એક ટૅપમાં ઉધાર ચૂકતે કરો અથવા CSV ડાઉનલોડ કરો.',
      },
    ],
    aboutLangTitle: 'સપોર્ટેડ ભાષાઓ અને ઉદાહરણો',
    aboutLangSubtitle: 'રોમન અંગ્રેજી અને સ્થાનિક ભારતીય લિપિ બંનેમાં કામ કરે છે.',
    aboutGlossaryTitle: 'મંડીના શબ્દોનો સરળ અર્થ',
    aboutGlossarySubtitle: 'ઍપમાં વપરાતા મુખ્ય બજાર શબ્દોનો અર્થ અહીં જાણો.',
    aboutGlossary: [
      {
        term: 'મંડી (Mandi)',
        meaning: 'કૃષિ જથ્થાબંધ બજાર જ્યાં ખેડૂતો ડુંગળી, મરચા, ટામેટા, ડાંગર અને હળદર વેચવા લાવે છે.',
      },
      {
        term: 'આડતિયા / દલાલ',
        meaning: 'ખેડૂત અને વેપારી વચ્ચે સોદો કરાવી હિસાબની પટ્ટી આપનાર લાઇસન્સધારી એજન્ટ.',
      },
      {
        term: 'પટ્ટી (Patti)',
        meaning: 'જથ્થો, ભાવ, કુલ રકમ, કમિશન, ચોખ્ખી રકમ, રોકડ અને બાકી બતાવતી પાકી રસીદ.',
      },
      {
        term: 'ઉધાર / બાકી',
        meaning: 'ચોખ્ખી રકમમાંથી રોકડ બાદ કર્યા પછી બચેલી બાકી રકમ.',
      },
    ],
    aboutFooterPrompt: 'જાતે અજમાવવા તૈયાર છો? વૉઇસ ડેસ્ક પર કોઈપણ સેમ્પલ દબાવો અથવા બોલો.',
    backToDeskBtn: 'મંડી ડેસ્ક પર પાછા જાઓ',
  },

  'mr-IN': {
    navVoiceDesk: 'व्हॉइस डेस्क',
    navActiveDeal: 'सक्रिय सौदा',
    navWhatsAppPatti: 'व्हॉट्सॲप पट्टी',
    navMandiLedger: 'मंडी खाते',
    navAbout: 'माहिती',
    navLedgerDesk: 'मंडी डेस्क',
    openDesk: 'डेस्क उघडा',
    resetDemo: 'डेमो रीसेट',
    resetting: 'रीसेट होत आहे...',
    interfaceLanguageLabel: 'ॲप भाषा',
    howItWorksLink: 'VaniTally कसे काम करते',
    mobileTabVoice: 'आवाज',
    mobileTabPatti: 'पट्टी',
    mobileTabLedger: 'खाते',
    mobileTabAbout: 'माहिती',

    deskTitle: 'मंडी व्हॉइस खाते आणि पट्टी डेस्क',
    deskSubtitle:
      'आडत्यांसाठी बोलून हिशोब — हिंदी, तेलुगु, कन्नड, तमिळ, मल्याळम, गुजराती, मराठी आणि इंग्रजी.',

    kpiTotalVolume: 'एकूण मंडी उलाढाल',
    kpiCashCollected: 'रोख वसुली',
    kpiPendingUdhaar: 'बाकी उधार',
    kpiCommission: 'आडत / दलाली',
    kpiDealSingular: 'सौदा',
    kpiDealPlural: 'सौदे',
    kpiConfirmedSuffix: 'नोंदवलेले',
    kpiCashSub: 'काउंटरवर रोख जमा',
    kpiUdhaarPendingSub: 'सौद्यांवर येणे बाकी',
    kpiUdhaarSettledSub: 'सर्व खाती चुकती',
    kpiCommissionSub: 'एकूण आडत शुल्क',

    voiceTitle: 'बोलून सौदा नोंदवा',
    voiceSubtitle: 'तुमची भाषा निवडा आणि सौदा किंवा दुरुस्ती बोला.',
    voiceLangAria: 'व्हॉइस भाषा निवडा',
    pushToTalk: 'बोलण्यासाठी दाबा',
    listeningStop: 'ऐकत आहे — थांबा',
    transcriptPlaceholder: 'किंवा येथे मंडी सौदा टाइप / पेस्ट करा...',
    parseBtn: 'समजा',
    speechUnsupportedHint:
      'या ब्राउझरमध्ये माइक उपलब्ध नाही; खाली टाइप करा किंवा नमुना बटण दाबा.',
    micDeniedError:
      'माइकची परवानगी नाकारली आहे. परवानगी द्या किंवा खालील नमुने तपासा.',
    micNoSpeechError: 'आवाज ऐकू आला नाही. माइक दाबून स्पष्ट बोला.',
    micGenericError: 'व्हॉइस त्रुटी. तुम्ही टाइप करू शकता किंवा नमुना सौदे वापरू शकता.',
    micStartFailedError: 'माइक सुरू होऊ शकला नाही. Chrome/Edge किंवा नमुना बटणे वापरा.',
    coreSamplesHeading: 'मुख्य चाचणी सौदे (माइकशिवाय)',
    regionalSamplesHeading: 'प्रादेशिक मंडी नमुने (टॅप करा)',
    selectedLabel: 'निवडले',
    sampleHinglishLabel: 'हिंग्लिश सौदा',
    sampleTeluguLabel: 'तेलुगु-इंग्रजी सौदा',
    sampleMissingRateLabel: 'दराशिवाय सौदा',
    sampleInlineEditLabel: 'त्वरित दुरुस्ती',
    sampleHintGuardrail: 'सुरक्षा तपासणी',
    sampleHintUpdatesRate: 'दर बदलेल',

    feedbackInlineUpdate: 'जुनी माहिती न पुसता फक्त नवीन बदल अपडेट झाला.',
    feedbackPartialDeal: 'अपूर्ण सौदा — राहिलेली महत्त्वाची माहिती नारंगी रंगात दाखवली आहे.',
    feedbackParsedClean: 'सौदा अचूक वाचला गेला. बेरीज तपासून सेव्ह करा.',
    feedbackSavedPrefix: 'सेव्ह झाले',
    feedbackSavedSuffix: 'व्हॉट्सॲप पट्टी कॉपी करण्यासाठी तयार आहे.',
    feedbackDemoRestored: 'डेमो मंडी खाते नमुना नोंदींसह पूर्ववत झाले.',

    inspectorTitle: 'सक्रिय सौदा तपासणी',
    inspectorSubtitle:
      'बदलण्यासाठी कोणत्याही चौकटीवर टॅप करा किंवा "Rate 1150 kar do" बोला.',
    clearBtn: 'साफ करा',
    clarificationTitle: 'माहिती अपूर्ण — सेव्ह थांबवले आहे',
    speakPromptBtn: 'सूचना ऐका',
    preparingShort: 'तयार होत आहे...',
    preparingVoice: 'आवाज तयार होत आहे...',
    partyNameLabel: 'पार्टी / शेतकरी नाव',
    partyNamePlaceholder: 'उदा., गणेश',
    requiredTag: 'आवश्यक',
    partyRoleLabel: 'पार्टी प्रकार',
    roleKisanLabel: 'शेतकरी / किसान',
    roleBuyerLabel: 'खरेदीदार / व्यापारी',
    qtyUnitLabel: 'प्रमाण आणि एकक',
    qtyPlaceholder: 'प्रमाण',
    commodityLabel: 'शेतमाल',
    commodityPlaceholder: 'कांदा, मिरची, टोमॅटो...',
    ratePerLabel: 'दर प्रति',
    missingRateTag: 'दर नाही',
    commissionLabel: 'दलाली (%)',
    cashPaidLabel: 'रोख दिले (₹)',
    grossAmountLabel: 'एकूण रक्कम',
    commissionShortLabel: 'दलाली',
    netPayableLabel: 'निव्वळ देय',
    baakiUdhaarLabel: 'बाकी उधार',
    readBackBtn: 'ऐकून तपासा',
    stopVoiceBtn: 'आवाज थांबवा',
    savingEntryBtn: 'सेव्ह होत आहे...',
    resolveFieldsBtn: 'सेव्ह करण्यासाठी राहिलेले रकाने भरा',
    confirmSaveBtn: 'पक्के करा आणि खात्यात सेव्ह करा',

    pattiTitle: 'व्हॉट्सॲप पट्टी प्रिव्ह्यू',
    pattiSavedSlipPrefix: 'सेव्ह पावती',
    pattiActiveDraftPrefix: 'सक्रिय मसुदा',
    pattiActiveDraftDefault: 'सक्रिय मसुदा प्रिव्ह्यू',
    backToDraftBtn: 'मसुद्याकडे परत',
    copyPattiBtn: 'व्हॉट्सॲप पट्टी कॉपी करा',
    copiedPattiBtn: 'पट्टी कॉपी झाली',
    shareWhatsAppBtn: 'व्हॉट्सॲपवर पाठवा',
    readPattiBtn: 'पट्टी ऐका',
    clipboardBlockedError: 'ब्राउझरने कॉपी थांबवले आहे. मजकूर निवडून कॉपी करा.',

    ledgerTitle: 'पक्के मंडी खाते',
    ledgerPersistedPrefix: 'लोकल स्टोरेजमध्ये सुरक्षित',
    recordSingular: 'नोंद',
    recordPlural: 'नोंदी',
    filterAll: 'सर्व',
    filterUdhaar: 'उधार बाकी',
    filterSettled: 'चुकते',
    downloadCsvBtn: 'CSV डाउनलोड',
    searchPlaceholder: 'नाव, माल किंवा पावती क्रमांक शोधा...',
    noMatchesTitle: 'जुळणारा मंडी व्यवहार सापडला नाही.',
    noMatchesEmptyHint: 'पहिला सौदा नोंदवण्यासाठी बोला किंवा नमुना बटण दाबा.',
    noMatchesFilterHint: 'इतर नोंदी पाहण्यासाठी शोध किंवा फिल्टर बदला.',
    netPrefix: 'निव्वळ',
    baakiUdhaarPrefix: 'बाकी उधार',
    paidPrefix: 'जमा',
    settledLabel: 'चुकते',
    cashPaidPrefix: 'रोख जमा',
    pattiBtn: 'पट्टी',
    settleUdhaarBtn: 'उधार चुकते करा',

    fieldPartyName: 'शेतकरी / पार्टीचे नाव',
    fieldQuantity: 'प्रमाण',
    fieldRatePer: 'दर प्रति',
    clarificationMissingPrefix: 'अपूर्ण माहिती:',
    clarificationPaused: 'पूर्ण होईपर्यंत सेव्ह थांबवले आहे.',
    clarificationRateHint: 'बोला उदा. "Rate 850 kar do" किंवा खाली दर लिहा.',
    clarificationQtyHint: 'प्रमाण बोला किंवा खाली लिहा.',
    clarificationPartyHint: 'नाव बोला किंवा खाली टाइप करा.',
    clarificationMultiHint: 'सेव्ह करण्यापूर्वी नारंगी रकाने भरा.',

    aboutKicker: 'VaniTally बद्दल · व्हॉइस मंडी खाते',
    aboutHeroTitle: 'भारतीय कृषी बाजार समित्यांसाठी बोलून चालणारे खातेपुस्तक',
    aboutHeroBody:
      'VaniTally दररोज बोललेले घाऊक सौदे काही सेकंदांत अचूक डिजिटल बिलांमध्ये आणि व्हॉट्सॲप पट्ट्यांमध्ये रूपांतरित करते. गोंगाटाच्या लिलावात कागदावर लिहिण्याऐवजी आडते आणि मुनीम आपल्या भाषेत बोलून लगेच हिशोब पक्का करू शकतात.',
    aboutHighlight1Title: '8 भारतीय भाषा',
    aboutHighlight1Body:
      'हिंदी, तेलुगु, कन्नड, तमिळ, मल्याळम, गुजराती, मराठी आणि भारतीय इंग्रजी बोली व लिपी समजते.',
    aboutHighlight2Title: 'नैसर्गिक मानवी आवाजात खात्री',
    aboutHighlight2Body:
      'निव्वळ देय रक्कम आणि बाकी उधार स्पष्ट मानवी आवाजात ऐकवते जेणेकरून शेतकरी आणि आडते दोघांनाही खात्री करता येते.',
    aboutHighlight3Title: 'अचूक गणित, शून्य चूक',
    aboutHighlight3Body:
      'सर्व रुपयांची बेरीज, दलाली आणि उधार अचूक मोजले जाते आणि महत्त्वाचा आकडा नसल्यास सेव्ह थांबवले जाते.',
    aboutChallengeKicker: 'रोजची अडचण',
    aboutChallengeTitle: 'पारंपरिक मंडी हिशोबात अडचणी का येतात',
    aboutChallengePoints: [
      'लिलाव वेगाने चालतो — गोण्यांचे वजन करताना फॉर्म टाइप करणे कठीण असते.',
      'हाताने लिहिलेल्या पावत्या हरवतात किंवा दलाली व रोख रकमेवरून वाद होतात.',
      'रात्री अनेक शेतकऱ्यांचे बाकी उधार हाताने मोजायला तासनतास लागतात.',
    ],
    aboutSolutionKicker: 'VaniTally चा उपाय',
    aboutSolutionTitle: 'मंडीच्या कामाच्या आणि बोलण्याच्या पद्धतीनुसार तयार',
    aboutSolutionPoints: [
      'गोणी, कांदा, शेतकरी, दर, दलाली अशा स्थानिक शब्दांसह एकाच दमात पूर्ण सौदा बोला.',
      'इतर माहिती न पुसता आवाजानेच दर किंवा रोख रक्कम बदला.',
      'लगेच व्हॉट्सॲप पट्टी तयार करा आणि दिवसाची उलाढाल, रोख, उधार व दलाली लाइव्ह पहा.',
    ],
    aboutStepsKicker: '4 सोप्या पायऱ्या',
    aboutStepsTitle: 'आवाजापासून व्हॉट्सॲप पट्टीपर्यंतची प्रक्रिया',
    aboutSteps: [
      {
        title: 'सौदा बोला किंवा नमुना दाबा',
        body: 'भाषा निवडा आणि शेतकऱ्याचे नाव, गोण्या, माल, दर, दलाली आणि रोख रक्कम बोला.',
      },
      {
        title: 'ऑटो सुरक्षा तपासणी व त्वरित दुरुस्ती',
        body: 'दर राहिला असल्यास नारंगी रंगात दाखवून सेव्ह थांबते; "Rate 1150 kar do" बोलून लगेच सुधारा.',
      },
      {
        title: 'स्पष्ट मानवी आवाजात वाचन',
        body: 'एकूण रक्कम, दलाली, निव्वळ देय आणि बाकी उधार नैसर्गिक आवाजात ऐकून पक्के करा.',
      },
      {
        title: 'सेव्ह करा, व्हॉट्सॲप पट्टी पाठवा आणि उधार ठेवा',
        body: 'खात्यात सेव्ह करा, व्हॉट्सॲप पट्टी शेअर करा, एका टॅपमध्ये उधार चुकते करा किंवा CSV डाउनलोड करा.',
      },
    ],
    aboutLangTitle: 'समर्थित भाषा आणि नमुना वाक्ये',
    aboutLangSubtitle: 'रोमन इंग्रजी आणि स्थानिक भारतीय लिप्या दोन्हीमध्ये काम करते.',
    aboutGlossaryTitle: 'मंडीच्या शब्दांचा सोपा अर्थ',
    aboutGlossarySubtitle: 'ॲपमधील महत्त्वाच्या बाजार शब्दांचा अर्थ येथे समजून घ्या.',
    aboutGlossary: [
      {
        term: 'मंडी (Mandi)',
        meaning: 'कृषी घाऊक बाजार समिती जिथे शेतकरी कांदा, मिरची, टोमॅटो, भात आणि हळद विक्रीसाठी आणतात.',
      },
      {
        term: 'आडत्या (Arhatiya)',
        meaning: 'शेतकरी आणि घाऊक व्यापाऱ्यांमध्ये विक्री करून हिशोबाची पट्टी देणारा परवानाधारक मध्यस्थ.',
      },
      {
        term: 'पट्टी (Patti)',
        meaning: 'प्रमाण, दर, एकूण रक्कम, दलाली, निव्वळ देय, रोख आणि बाकी दर्शवणारी पावती.',
      },
      {
        term: 'उधार / बाकी',
        meaning: 'निव्वळ देय रकमेतून रोख रक्कम वजा केल्यानंतर शिल्लक राहिलेली बाकी.',
      },
    ],
    aboutFooterPrompt: 'स्वतः वापरून पाहायचे आहे का? व्हॉइस डेस्कवर कोणताही नमुना दाबा किंवा बोला.',
    backToDeskBtn: 'मंडी डेस्कवर परत जा',
  },
};

export function getUiCopy(lang: SpeechLang): UiCopy {
  return UI_TRANSLATIONS[lang] ?? UI_TRANSLATIONS['en-IN'];
}

export function formatLocalizedClarification(
  missingFields: CriticalField[],
  draft: DealDraft,
  uiLang: SpeechLang,
): string | null {
  if (missingFields.length === 0) return null;
  const t = getUiCopy(uiLang);

  const labelMap: Record<CriticalField, string> = {
    partyName: t.fieldPartyName,
    quantity: `${t.fieldQuantity} (${draft.unit})`,
    rate: `${t.fieldRatePer} ${draft.unit}`,
  };

  const missingLabels = missingFields.map((f) => labelMap[f]).join(' · ');
  let hint = t.clarificationMultiHint;
  if (missingFields.length === 1 && missingFields[0] === 'rate') {
    hint = t.clarificationRateHint;
  } else if (missingFields.length === 1 && missingFields[0] === 'quantity') {
    hint = t.clarificationQtyHint;
  } else if (missingFields.length === 1 && missingFields[0] === 'partyName') {
    hint = t.clarificationPartyHint;
  }

  return `${t.clarificationMissingPrefix} ${missingLabels}. ${t.clarificationPaused} ${hint}`;
}
