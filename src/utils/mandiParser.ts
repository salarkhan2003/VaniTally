import {
  computeLedgerMath,
  formatINR,
} from '../../shared/ledgerTypes.ts';
import type {
  CriticalField,
  DealDraft,
  LedgerEntry,
  MandiUnit,
  PartyRole,
  SpeechLang,
} from '../../shared/ledgerTypes.ts';

export interface ParseResult {
  draft: DealDraft;
  isInlineEdit: boolean;
  updatedFields: string[];
  missingFields: CriticalField[];
  clarificationPrompt: string | null;
}

const UNICODE_DIGIT_SCRIPTS = [
  '०१२३४५६७८९', // Devanagari (hi-IN, mr-IN)
  '౦౧౨౩౪౫౬౭౮౯', // Telugu (te-IN)
  '೦೧೨೩೪೫೬೭೮೯', // Kannada (kn-IN)
  '௦௧௨௩௪௫௬௭௮௯', // Tamil (ta-IN)
  '൦൧൨൩൪൫൬൭൮൯', // Malayalam (ml-IN)
  '૦૧૨૩૪૫૬૭૮૯', // Gujarati (gu-IN)
];

const SCRIPT_TO_ROMAN_WORDS: Array<[RegExp, string]> = [
  // Hindi & Marathi Devanagari
  [/किसान|किसाण|शेतकरी/g, ' kisan '],
  [/व्यापारी|खरीदार|ग्राहक/g, ' buyer '],
  [/बोर[ाेी]|गोणी|पोते|पिशवी/g, ' bora '],
  [/बस्ता|बस्ते/g, ' basta '],
  [/क्रेट|पेटी/g, ' crate '],
  [/क्विंटल|कुंतल/g, ' quintal '],
  [/किलो/g, ' kilo '],
  [/प्याज|प्याज़|कांदा/g, ' pyaz '],
  [/मिर्च|मिर्ची/g, ' mirchi '],
  [/टमाटर|टोमॅटो/g, ' tamatar '],
  [/आलू|आलु|बटाटा|बटाटे/g, ' aloo '],
  [/धान|चावल|तांदूळ|भात/g, ' dhan '],
  [/हल्दी|हळद/g, ' haldi '],
  [/भाव|रेट|दर/g, ' rate '],
  [/कमीशन|कमिशन्|आढ़त|आडत|दलाली/g, ' commission '],
  [/प्रतिशत|परसेंट|टक्के/g, ' % '],
  [/नगद|नकद|कैश|रोख|रोकड/g, ' cash '],
  [/दिया|दिए|दिये|दिले|जमा/g, ' diya '],
  [/उधार|बाकी|बाक़ी/g, ' udhaar '],
  [/कर\s*दो|करो|बदलो|करा|बदला/g, ' kar do '],

  // Telugu
  [/రైతు/g, ' rythu '],
  [/వ్యాపారి|కొనుగోలుదారు/g, ' buyer '],
  [/బస్తా|బస్తాలు/g, ' basta '],
  [/బోరా/g, ' bora '],
  [/క్రేట్/g, ' crate '],
  [/క్వింటాల్/g, ' quintal '],
  [/కిలో/g, ' kilo '],
  [/ఉల్లిపాయ|ఉల్లి/g, ' pyaz '],
  [/మిర్చి|మిరపకాయ|మిరప/g, ' mirchi '],
  [/టమాట|టమోటా/g, ' tamatar '],
  [/బంగాళదుంప|ఆలూ/g, ' aloo '],
  [/వరి|ధాన్యం/g, ' dhan '],
  [/పసుపు/g, ' haldi '],
  [/రేటు|ధర/g, ' rate '],
  [/కమీషన్/g, ' commission '],
  [/క్యాష్|నగదు/g, ' cash '],
  [/ఇచ్చాను|ఇచ్చారు/g, ' ichanu '],
  [/బాకీ|ఉధార్/g, ' udhaar '],
  [/చేయి|చెయ్యి|మార్చు/g, ' kar do '],

  // Kannada
  [/ರೈತ/g, ' raitha '],
  [/ವ್ಯಾಪಾರಿ|ಖರೀದಿದಾರ/g, ' buyer '],
  [/ಚೀಲ|ಮೂಟೆ/g, ' bora '],
  [/ಬಸ್ತಾ/g, ' basta '],
  [/ಕ್ರೇಟ್/g, ' crate '],
  [/ಕ್ವಿಂಟಾಲ್/g, ' quintal '],
  [/ಕಿಲೋ|ಕೆಜಿ/g, ' kilo '],
  [/ಈರುಳ್ಳಿ|ಉಳ್ಳಾಗಡ್ಡಿ/g, ' pyaz '],
  [/ಮೆಣಸಿನಕಾಯಿ|ಮೆಣಸು/g, ' mirchi '],
  [/ಟೊಮೇಟೊ|ಟೊಮೆಟೊ/g, ' tamatar '],
  [/ಆಲೂಗಡ್ಡೆ/g, ' aloo '],
  [/ಭತ್ತ|ಅಕ್ಕಿ/g, ' dhan '],
  [/ಅರಿಶಿನ/g, ' haldi '],
  [/ದರ|ಬೆಲೆ|ರೇಟ್/g, ' rate '],
  [/ಕಮಿಷನ್/g, ' commission '],
  [/ನಗದು|ಕ್ಯಾಶ್/g, ' cash '],
  [/ಕೊಟ್ಟೆ|ಕೊಟ್ಟರು|ಕೊಟ್ಟಿದ್ದೇನೆ/g, ' diya '],
  [/ಬಾಕಿ|ಸಾಲ/g, ' udhaar '],
  [/ಮಾಡು|ಮಾಡಿ|ಬದಲಾಯಿಸು/g, ' kar do '],

  // Tamil
  [/விவசாயி/g, ' vivasayi '],
  [/வியாபாரி/g, ' buyer '],
  [/மூட்டை/g, ' bora '],
  [/பஸ்தா/g, ' basta '],
  [/கிரேட்/g, ' crate '],
  [/குவிண்டால்/g, ' quintal '],
  [/கிலோ/g, ' kilo '],
  [/வெங்காயம்/g, ' pyaz '],
  [/மிளகாய்/g, ' mirchi '],
  [/தக்காளி/g, ' tamatar '],
  [/உருளைக்கிழங்கு|உருளை/g, ' aloo '],
  [/நெல்|அரிசி/g, ' dhan '],
  [/மஞ்சள்/g, ' haldi '],
  [/விலை|ரேட்/g, ' rate '],
  [/கமிஷன்|தரகு/g, ' commission '],
  [/ரொக்கம்|பணம்|கேச|காசு/g, ' cash '],
  [/கொடுத்தேன்|கொடுத்தார்/g, ' diya '],
  [/பாக்கி|கடன்/g, ' udhaar '],
  [/பண்ணு|மாற்று|செய்/g, ' kar do '],

  // Malayalam
  [/കർഷകൻ/g, ' karshakan '],
  [/വ്യാപാരി/g, ' buyer '],
  [/ചാക്ക്/g, ' bora '],
  [/ബസ്ത/g, ' basta '],
  [/ക്രെയിറ്റ്/g, ' crate '],
  [/ക്വിന്റൽ/g, ' quintal '],
  [/കിലോ/g, ' kilo '],
  [/സവാള|ഉള്ളി/g, ' pyaz '],
  [/മുളക്/g, ' mirchi '],
  [/തക്കാളി/g, ' tamatar '],
  [/ഉരുളക്കിழങ്ങ്/g, ' aloo '],
  [/നെല്ല്|അരി/g, ' dhan '],
  [/മഞ്ഞൾ/g, ' haldi '],
  [/വില|റേറ്റ്/g, ' rate '],
  [/കമ്മീഷൻ/g, ' commission '],
  [/പണം|ക്യാഷ്/g, ' cash '],
  [/തന്നു|കൊടുത്തു/g, ' diya '],
  [/ബാക്കി|കടം/g, ' udhaar '],
  [/ആക്കൂ|മാറ്റൂ|ചെയ്യൂ/g, ' kar do '],

  // Gujarati
  [/ખેડૂત/g, ' khedut '],
  [/વેપારી|ખરીદનાર/g, ' buyer '],
  [/ગૂણી|બોરી/g, ' bora '],
  [/બસ્તા/g, ' basta '],
  [/ક્રેટ/g, ' crate '],
  [/ક્વિન્ટલ/g, ' quintal '],
  [/કિલો/g, ' kilo '],
  [/ડુંગળી|કાંદા/g, ' pyaz '],
  [/મરચા|મરચાં/g, ' mirchi '],
  [/ટામેટા|ટમેટાં/g, ' tamatar '],
  [/બટાકા|બટાટા/g, ' aloo '],
  [/ડાંગર|ચોખા/g, ' dhan '],
  [/હળદર/g, ' haldi '],
  [/ભાવ|દર/g, ' rate '],
  [/કમિશન|દલાલી/g, ' commission '],
  [/ટકા/g, ' % '],
  [/રોકડા|રોકડ|કેશ/g, ' cash '],
  [/આપ્યા|આપ્યું|આપ્યા છે/g, ' diya '],
  [/બાકી|ઉધાર/g, ' udhaar '],
  [/કરો|કરી\s*દો|બદલો/g, ' kar do '],
];

const SPOKEN_NUMBER_WORDS: Record<string, number> = {
  // Hindi / Marathi / Gujarati / English
  ek: 1, one: 1, okati: 1, ondu: 1, onnu: 1,
  do: 2, don: 2, be: 2, two: 2, rendu: 2, eradu: 2, randu: 2,
  teen: 3, tran: 3, three: 3, moodu: 3, mooru: 3, moonu: 3, moonnu: 3,
  char: 4, chaar: 4, four: 4, nalugu: 4, nalku: 4, naalu: 4,
  paanch: 5, panch: 5, five: 5, aidu: 5, anju: 5, anchu: 5,
  chhe: 6, che: 6, chha: 6, saha: 6, six: 6, aaru: 6, aru: 6,
  saat: 7, sat: 7, seven: 7, edu: 7, elu: 7, ezhu: 7,
  aath: 8, ath: 8, eight: 8, enimidi: 8, entu: 8, ettu: 8,
  nau: 9, nav: 9, nine: 9, tommidi: 9, ombattu: 9, onbadhu: 9, ombathu: 9,
  das: 10, daha: 10, ten: 10, padi: 10, hattu: 10, paththu: 10,
  gyarah: 11, eleven: 11,
  barah: 12, twelve: 12,
  terah: 13, thirteen: 13,
  chaudah: 14, fourteen: 14,
  pandrah: 15, fifteen: 15,
  solah: 16, sixteen: 16,
  satrah: 17, seventeen: 17,
  atharah: 18, eighteen: 18,
  unnis: 19, nineteen: 19,
  bees: 20, vees: 20, twenty: 20, iravai: 20, ippattu: 20, irupadhu: 20, irupathu: 20,
  pachchees: 25, twentyfive: 25,
  tees: 30, thirty: 30, muppai: 30, muvattu: 30, muppadhu: 30, muppathu: 30,
  chalis: 40, forty: 40, nalabhai: 40, nalavattu: 40, naarpadhu: 40, nalpathu: 40,
  pachaas: 50, pachas: 50, pannas: 50, fifty: 50, yabhai: 50, aivattu: 50, aimpadhu: 50, ambathu: 50,
};

const UNIT_ALIASES: Array<[RegExp, MandiUnit]> = [
  [/\b(bora|bori|boriya|boriyan|bag|bags|goni|pote|cheela|chila|moote|mootai|muttai|chaakku|chakku|guni)\b/i, 'bora'],
  [/\b(basta|baste|bastalu|sack|sacks)\b/i, 'basta'],
  [/\b(crate|crates|peti|petiya|box|boxes)\b/i, 'crate'],
  [/\b(quintal|quintals|qtl|qtls|kuntal|kintal)\b/i, 'quintal'],
  [/\b(kilo|kilos|kg|kgs|kilogram|kilograms)\b/i, 'kilo'],
];

const COMMODITY_ALIASES: Array<[RegExp, string]> = [
  [/\b(pyaz|pyaaz|piaaz|onion|onions|kanda|ullipaya|ulli|eerulli|irulli|ullagadde|vengayam|savala|dungri)\b/i, 'pyaz'],
  [/\b(mirchi|mirch|mirapakaya|menasinakayi|menasu|milagai|molaga|mulaku|marcha|chilli|chillies|chili|red\s*chilli)\b/i, 'mirchi'],
  [/\b(tamatar|tamata|tameta|thakkali|takkali|tomato|tomatoes)\b/i, 'tamatar'],
  [/\b(aloo|alu|potato|potatoes|bangaladumpa|batata|bataka|alugadde|urulai|urulakizhangu)\b/i, 'aloo'],
  [/\b(dhan|dhaan|dhanya|paddy|rice|chawal|vadlu|bhatta|nel|nellu|dangar|tandul|bhat)\b/i, 'dhan'],
  [/\b(haldi|turmeric|pasupu|arishina|manjal|haldar|halad)\b/i, 'haldi'],
];

export const COMMODITY_LABELS: Record<string, string> = {
  pyaz: 'Pyaz (Onion)',
  mirchi: 'Mirchi (Chilli)',
  tamatar: 'Tamatar (Tomato)',
  aloo: 'Aloo (Potato)',
  dhan: 'Dhan (Paddy)',
  haldi: 'Haldi (Turmeric)',
};

export function createEmptyDraft(language: SpeechLang = 'hi-IN'): DealDraft {
  return {
    partyName: '',
    role: 'Kisan',
    quantity: null,
    unit: 'bora',
    commodity: 'pyaz',
    rate: null,
    commissionPct: 0,
    cashPaid: 0,
    rawUtterance: '',
    language,
  };
}

function normalizeScriptAndNumbers(input: string): string {
  let text = input.trim();

  // Convert regional Unicode digits (Devanagari, Telugu, Kannada, Tamil, Malayalam, Gujarati) to ASCII
  for (const digits of UNICODE_DIGIT_SCRIPTS) {
    const regex = new RegExp(`[${digits}]`, 'g');
    text = text.replace(regex, (d) => String(digits.indexOf(d)));
  }

  // Normalize native scripts to Romanized Mandi terms
  for (const [pattern, replacement] of SCRIPT_TO_ROMAN_WORDS) {
    text = text.replace(pattern, replacement);
  }

  // Remove Indian thousands commas inside numbers (e.g., 30,000 -> 30000)
  text = text.replace(/(\d),(?=\d{2,3}\b)/g, '$1');

  // Convert standalone spoken number words (e.g., "das bora" -> "10 bora")
  text = text.replace(/\b([a-z]+)\b/gi, (word) => {
    const lower = word.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(SPOKEN_NUMBER_WORDS, lower)) {
      return String(SPOKEN_NUMBER_WORDS[lower]);
    }
    return word;
  });

  return text.replace(/\s+/g, ' ').trim();
}

function cleanNumericString(raw: string): number | null {
  const num = Number(raw.replace(/,/g, ''));
  return Number.isFinite(num) && num >= 0 ? num : null;
}

const KISAN_KEYWORDS =
  'kisan|kisaan|rythu|raitu|raitha|farmer|khedut|shetkari|vivasayi|karshakan';
const BUYER_KEYWORDS =
  'buyer|vyapari|vyabari|viyapari|vepari|trader|merchant|kharidar|kharidhar|seth|dukaandar';

function extractRole(text: string): PartyRole | null {
  if (new RegExp(`\\b(${BUYER_KEYWORDS})\\b`, 'i').test(text)) {
    return 'Buyer';
  }
  if (new RegExp(`\\b(${KISAN_KEYWORDS})\\b`, 'i').test(text)) {
    return 'Kisan';
  }
  return null;
}

function extractPartyName(text: string): string | null {
  // Explicit inline edit: "party Ramesh kar do" or "name Ramesh"
  const explicitMatch = text.match(
    new RegExp(
      `\\b(?:party|name|${KISAN_KEYWORDS}|${BUYER_KEYWORDS})\\s+([a-zA-Z\\u0900-\\u0D7F]{2,24})(?:\\s+(?:kar do|set|update|change))?`,
      'i',
    ),
  );
  if (
    explicitMatch &&
    !/^(kisan|rythu|raitha|khedut|shetkari|vivasayi|karshakan|buyer|vyapari|rate|cash|commission|quantity|bora|basta|crate|quintal|kilo|\d+)$/i.test(
      explicitMatch[1],
    )
  ) {
    return capitalizeName(explicitMatch[1]);
  }

  // "<Name> kisan / rythu / raitha / khedut / shetkari / vivasayi / karshakan / buyer / vyapari"
  const beforeRoleMatch = text.match(
    new RegExp(
      `^([a-zA-Z\\u0900-\\u0D7F]{2,24}(?:\\s+[a-zA-Z\\u0900-\\u0D7F]{2,20})?)\\s+(?:${KISAN_KEYWORDS}|${BUYER_KEYWORDS})\\b`,
      'i',
    ),
  );
  if (beforeRoleMatch) {
    const candidate = beforeRoleMatch[1].trim();
    if (!/^(rate|cash|commission|today|aaj|new|entry)$/i.test(candidate)) {
      return capitalizeName(candidate);
    }
  }

  // Fallback: leading name before comma if not a number or keyword
  const commaMatch = text.match(/^([a-zA-Z\u0900-\u0D7F]{2,24}(?:\s+[a-zA-Z\u0900-\u0D7F]{2,20})?)\s*,/);
  if (commaMatch) {
    const candidate = commaMatch[1].trim();
    if (!/^(rate|cash|commission|qty|quantity|update)$/i.test(candidate)) {
      return capitalizeName(candidate);
    }
  }

  return null;
}

function capitalizeName(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function extractUnit(text: string): MandiUnit | null {
  for (const [regex, unit] of UNIT_ALIASES) {
    if (regex.test(text)) {
      return unit;
    }
  }
  return null;
}

function extractCommodity(text: string): string | null {
  for (const [regex, commodity] of COMMODITY_ALIASES) {
    if (regex.test(text)) {
      return commodity;
    }
  }
  return null;
}

function extractQuantity(text: string): number | null {
  const unitRegex =
    /\b(\d+(?:\.\d+)?)\s*(?:bora|bori|boriya|boriyan|bags?|goni|pote|cheela|chila|moote|mootai|muttai|chaakku|chakku|guni|basta|baste|bastalu|sacks?|crates?|peti|petiya|boxes|quintals?|qtls?|kuntal|kintal|kilos?|kgs?|kilograms?)\b/i;
  const unitMatch = text.match(unitRegex);
  if (unitMatch) {
    return cleanNumericString(unitMatch[1]);
  }

  const explicitQty = text.match(
    /\b(?:quantity|qty|wazan|weight|count)\s*(?:is|of|:|=)?\s*(\d+(?:\.\d+)?)\b/i,
  );
  if (explicitQty) {
    return cleanNumericString(explicitQty[1]);
  }

  return null;
}

function extractRate(text: string): number | null {
  const patterns: RegExp[] = [
    /\b(\d+(?:\.\d+)?)\s*(?:ka\s*|na\s*|ni\s*|da\s*|de\s*|chi\s*)?(?:bhav|bhaav|rate|dar|dara|dhara|bele|vilai|vila|rupaye|rupees|rs|inr)\b/i,
    /(?:\b(?:rate|bhav|bhaav|dar|dara|dhara|bele|vilai|vila|price)\s*(?:is|of|at|:|=)?\s*|@\s*)(\d+(?:\.\d+)?)\b/i,
    /\b(\d+(?:\.\d+)?)\s*(?:per|\/|prati)\s*(?:bora|basta|crate|quintal|qtl|kilo|kg|unit|mootai|chakku|goni)\b/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      const value = cleanNumericString(match[1]);
      if (value !== null && value > 0) {
        return value;
      }
    }
  }
  return null;
}

function extractCommissionPct(text: string): number | null {
  const patterns: RegExp[] = [
    /\b(\d+(?:\.\d+)?)\s*(?:%|percent|per\s*cent|pratishat|taka|takke)\s*(?:commission|dalali|arhat|adhat|adat|fee)?\b/i,
    /\b(?:commission|dalali|arhat|adhat|adat)\s*(?:is|at|:|=)?\s*(\d+(?:\.\d+)?)\s*(?:%|percent|per\s*cent|taka|takke)?\b/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      const val = cleanNumericString(match[1]);
      if (val !== null && val >= 0 && val <= 50) {
        return val;
      }
    }
  }
  return null;
}

function extractCashPaid(text: string): number | null {
  const patterns: RegExp[] = [
    /\b(\d+(?:\.\d+)?)\s*(?:rupaye|rs|rupees)?\s*(?:cash|nagad|nakad|nagadu|rokh|rokad|rokda|rokkam|panam|kasu|jama|paid|advance|diya|diye|dile|ichanu|icharu|kotte|kottidini|kuduthen|koduthen|thannu|koduthu|aapya|apya)\b/i,
    /\b(?:cash|nagad|nakad|nagadu|rokh|rokad|rokda|rokkam|panam|kasu|paid|jama|advance)\s*(?:diya|dile|ichanu|kotte|kuduthen|thannu|aapya|is|amount|:|=)?\s*(\d+(?:\.\d+)?)\b/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      const val = cleanNumericString(match[1]);
      if (val !== null && val >= 0) {
        return val;
      }
    }
  }
  return null;
}

export function evaluateDraftCompleteness(draft: DealDraft): {
  missingFields: CriticalField[];
  clarificationPrompt: string | null;
} {
  const missingFields: CriticalField[] = [];
  if (!draft.partyName.trim()) {
    missingFields.push('partyName');
  }
  if (draft.quantity === null || draft.quantity <= 0) {
    missingFields.push('quantity');
  }
  if (draft.rate === null || draft.rate <= 0) {
    missingFields.push('rate');
  }

  if (missingFields.length === 0) {
    return { missingFields: [], clarificationPrompt: null };
  }

  const labelMap: Record<CriticalField, string> = {
    partyName: 'Party / Kisan Name',
    quantity: `Quantity (${draft.unit})`,
    rate: `Rate per ${draft.unit}`,
  };

  const missingLabels = missingFields.map((f) => labelMap[f]);
  const who = draft.partyName.trim() ? ` for ${draft.partyName.trim()}` : '';

  let hint = '';
  if (missingFields.includes('rate') && missingFields.length === 1) {
    hint = `Speak e.g. "Rate 850 kar do" or enter the rate per ${draft.unit} below.`;
  } else if (missingFields.includes('quantity') && missingFields.length === 1) {
    hint = `Speak e.g. "15 ${draft.unit}" or tap Quantity below.`;
  } else if (missingFields.includes('partyName') && missingFields.length === 1) {
    hint = 'Speak e.g. "Ramesh kisan" or type the party name below.';
  } else {
    hint = 'Speak the missing details or edit the highlighted amber fields below before saving.';
  }

  return {
    missingFields,
    clarificationPrompt: `Missing ${missingLabels.join(' & ')}${who}. Saving is paused until resolved. ${hint}`,
  };
}

export function parseMandiUtterance(
  rawInput: string,
  language: SpeechLang,
  existingDraft: DealDraft | null,
): ParseResult {
  const normalized = normalizeScriptAndNumbers(rawInput);

  const parsedParty = extractPartyName(normalized);
  const parsedRole = extractRole(normalized);
  const parsedQty = extractQuantity(normalized);
  const parsedUnit = extractUnit(normalized);
  const parsedCommodity = extractCommodity(normalized);
  const parsedRate = extractRate(normalized);
  const parsedCommission = extractCommissionPct(normalized);
  const parsedCash = extractCashPaid(normalized);

  const hasActiveDraft =
    existingDraft !== null &&
    Boolean(
      existingDraft.partyName.trim() ||
        existingDraft.quantity !== null ||
        existingDraft.rate !== null ||
        existingDraft.cashPaid > 0,
    );

  const hasExplicitEditCue =
    /\b(kar\s*do|karo|kara|badal|badla|change|update|fix|edit|set|cheyi|marchu|maadu|madi|pannu|maathu|aakku)\b/i.test(
      normalized,
    );

  const extractedCount = [
    parsedParty,
    parsedQty,
    parsedRate,
    parsedCommission,
    parsedCash,
    parsedCommodity,
  ].filter((v) => v !== null).length;

  let inferredBareRate: number | null = null;
  let inferredBareQty: number | null = null;
  if (
    hasActiveDraft &&
    extractedCount === 0 &&
    /^\d+(?:\.\d+)?$/.test(normalized)
  ) {
    const bareNumber = cleanNumericString(normalized);
    if (bareNumber !== null && bareNumber > 0) {
      if (existingDraft.rate === null) {
        inferredBareRate = bareNumber;
      } else if (existingDraft.quantity === null) {
        inferredBareQty = bareNumber;
      }
    }
  }

  const looksLikeFreshDeal =
    parsedParty !== null && (parsedQty !== null || parsedCommodity !== null);

  const isInlineEdit =
    hasActiveDraft &&
    !looksLikeFreshDeal &&
    (hasExplicitEditCue ||
      extractedCount <= 2 ||
      inferredBareRate !== null ||
      inferredBareQty !== null);

  const updatedFields: string[] = [];
  let nextDraft: DealDraft;

  if (isInlineEdit && existingDraft) {
    nextDraft = {
      ...existingDraft,
      language,
      rawUtterance: rawInput.trim(),
    };

    if (parsedParty !== null) {
      nextDraft.partyName = parsedParty;
      updatedFields.push('Party');
    }
    if (parsedRole !== null) {
      nextDraft.role = parsedRole;
      updatedFields.push('Role');
    }
    if (parsedQty !== null || inferredBareQty !== null) {
      nextDraft.quantity = parsedQty ?? inferredBareQty;
      updatedFields.push('Quantity');
    }
    if (parsedUnit !== null) {
      nextDraft.unit = parsedUnit;
      updatedFields.push('Unit');
    }
    if (parsedCommodity !== null) {
      nextDraft.commodity = parsedCommodity;
      updatedFields.push('Commodity');
    }
    if (parsedRate !== null || inferredBareRate !== null) {
      nextDraft.rate = parsedRate ?? inferredBareRate;
      updatedFields.push('Rate');
    }
    if (parsedCommission !== null) {
      nextDraft.commissionPct = parsedCommission;
      updatedFields.push('Commission');
    }
    if (parsedCash !== null) {
      nextDraft.cashPaid = parsedCash;
      updatedFields.push('Cash Paid');
    }
  } else {
    nextDraft = {
      partyName: parsedParty ?? '',
      role: parsedRole ?? 'Kisan',
      quantity: parsedQty,
      unit: parsedUnit ?? 'bora',
      commodity: parsedCommodity ?? 'pyaz',
      rate: parsedRate,
      commissionPct: parsedCommission ?? 0,
      cashPaid: parsedCash ?? 0,
      rawUtterance: rawInput.trim(),
      language,
    };

    if (parsedParty) updatedFields.push('Party');
    if (parsedQty !== null) updatedFields.push('Quantity');
    if (parsedRate !== null) updatedFields.push('Rate');
    if (parsedCommission !== null) updatedFields.push('Commission');
    if (parsedCash !== null) updatedFields.push('Cash Paid');
  }

  const { missingFields, clarificationPrompt } = evaluateDraftCompleteness(nextDraft);

  return {
    draft: nextDraft,
    isInlineEdit,
    updatedFields,
    missingFields,
    clarificationPrompt,
  };
}

export function formatWhatsAppPatti(
  deal: Pick<
    DealDraft,
    | 'partyName'
    | 'role'
    | 'quantity'
    | 'unit'
    | 'commodity'
    | 'rate'
    | 'commissionPct'
    | 'cashPaid'
  > & { receiptNo?: string; createdAt?: string },
): string {
  const math = computeLedgerMath(
    deal.quantity,
    deal.rate,
    deal.commissionPct,
    deal.cashPaid,
  );
  const dateObj = deal.createdAt ? new Date(deal.createdAt) : new Date();
  const dateStr = dateObj.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const timeStr = dateObj.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const commodityDisplay =
    COMMODITY_LABELS[deal.commodity.toLowerCase()] ?? capitalizeName(deal.commodity);
  const qtyDisplay = deal.quantity ?? '—';
  const rateDisplay = deal.rate !== null ? formatINR(deal.rate) : 'Pending';
  const partyDisplay = deal.partyName.trim() || 'Pending Party';
  const slipNo = deal.receiptNo ?? 'DRAFT';

  return [
    '*VANITALLY MANDI PATTI*',
    `Slip: ${slipNo} | ${dateStr}, ${timeStr}`,
    '--------------------------------',
    `Party: ${partyDisplay} (${deal.role})`,
    `Item: ${commodityDisplay}`,
    `Qty x Rate: ${qtyDisplay} ${deal.unit} x ${rateDisplay}`,
    '--------------------------------',
    `Gross Amount: ${formatINR(math.grossAmount)}`,
    `Arhat (${deal.commissionPct}%): -${formatINR(math.commissionAmount)}`,
    `*Net Payable: ${formatINR(math.netPayable)}*`,
    `Cash Paid: ${formatINR(deal.cashPaid)}`,
    `*Baaki Udhaar: ${formatINR(math.udhaar)}*`,
    '--------------------------------',
    'Recorded via VaniTally Voice Ledger',
  ].join('\n');
}

export function formatSpokenConfirmation(
  deal: DealDraft | LedgerEntry,
  missingFields: CriticalField[] = [],
): string {
  const party = deal.partyName.trim() || 'Party';
  if (missingFields.length > 0) {
    const missingNames = missingFields
      .map((f) => (f === 'partyName' ? 'party name' : f))
      .join(' and ');
    return `Recorded partial entry for ${party}. Please tell me the ${missingNames} before saving.`;
  }

  const math = computeLedgerMath(
    deal.quantity,
    deal.rate,
    deal.commissionPct,
    deal.cashPaid,
  );

  const qtyText = deal.quantity ?? 0;
  const rateText = deal.rate ?? 0;

  switch (deal.language) {
    case 'hi-IN':
      return `${party} ${deal.role}, ${qtyText} ${deal.unit} ${deal.commodity}, ${rateText} rupaye bhav. Kul rakam ${math.grossAmount} rupaye, ${deal.commissionPct} percent commission kat ke net ${math.netPayable} rupaye. Cash ${deal.cashPaid} rupaye jama, baaki udhaar ${math.udhaar} rupaye.`;
    case 'te-IN':
      return `${party} ${deal.role}, ${qtyText} ${deal.unit} ${deal.commodity}, ${rateText} rate. Gross ${math.grossAmount} rupees, ${deal.commissionPct} percent commission taruvatha net ${math.netPayable} rupees. Cash ${deal.cashPaid} rupees icharu, baki udhaar ${math.udhaar} rupees.`;
    case 'kn-IN':
      return `${party} ${deal.role}, ${qtyText} ${deal.unit} ${deal.commodity}, ${rateText} rupayi bele. Ottu ${math.grossAmount} rupayi, ${deal.commissionPct} percent commission kaledu net ${math.netPayable} rupayi. Nagadu ${deal.cashPaid} rupayi, baki saala ${math.udhaar} rupayi.`;
    case 'ta-IN':
      return `${party} ${deal.role}, ${qtyText} ${deal.unit} ${deal.commodity}, ${rateText} rupaai vilai. Moththam ${math.grossAmount} rupaai, ${deal.commissionPct} percent commission pogha net ${math.netPayable} rupaai. Rokkam ${deal.cashPaid} rupaai, baaki kadan ${math.udhaar} rupaai.`;
    case 'ml-IN':
      return `${party} ${deal.role}, ${qtyText} ${deal.unit} ${deal.commodity}, ${rateText} roopa vila. Aake ${math.grossAmount} roopa, ${deal.commissionPct} percent commission kazhinju net ${math.netPayable} roopa. Cash ${deal.cashPaid} roopa thannu, baaki ${math.udhaar} roopa.`;
    case 'gu-IN':
      return `${party} ${deal.role}, ${qtyText} ${deal.unit} ${deal.commodity}, ${rateText} rupiya bhav. Kul ${math.grossAmount} rupiya, ${deal.commissionPct} taka commission bad karta net ${math.netPayable} rupiya. Rokda ${deal.cashPaid} rupiya aapya, baki udhaar ${math.udhaar} rupiya.`;
    case 'mr-IN':
      return `${party} ${deal.role}, ${qtyText} ${deal.unit} ${deal.commodity}, ${rateText} rupaye dar. Ekun ${math.grossAmount} rupaye, ${deal.commissionPct} takke dalali vajavat net ${math.netPayable} rupaye. Rokh ${deal.cashPaid} rupaye dile, baaki udhaar ${math.udhaar} rupaye.`;
    default:
      return `${party}, ${deal.role}. ${qtyText} ${deal.unit} of ${deal.commodity} at ${rateText} rupees per ${deal.unit}. Net payable is ${math.netPayable} rupees after ${deal.commissionPct} percent commission. Cash paid ${deal.cashPaid} rupees, balance udhaar ${math.udhaar} rupees.`;
  }
}
