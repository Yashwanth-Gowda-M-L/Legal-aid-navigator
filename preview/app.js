const api = async (path, options = {}) => {
  const token = localStorage.getItem("previewToken");
  const response = await fetch(path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
};

const app = document.querySelector("#app");
let categories = [];
let documents = [];
let language = localStorage.getItem("previewLanguage") || "en";
let dictionary = {};

const assistantLabels = {
  en: "Legal Assistant",
  hi: "कानूनी सहायक",
  kn: "ಕಾನೂನು ಸಹಾಯಕ",
  ta: "சட்ட உதவியாளர்",
  te: "న్యాయ సహాయకుడు",
  ml: "നിയമ സഹായി",
  mr: "कायदेशीर सहाय्यक",
  bn: "আইনি সহায়ক",
  gu: "કાનૂની સહાયક",
  pa: "ਕਾਨੂੰਨੀ ਸਹਾਇਕ"
};

const languageOptions = [
  ["en", "English", "EN"],
  ["hi", "Hindi", "HI"],
  ["kn", "Kannada", "KN"],
  ["ta", "Tamil", "TA"],
  ["te", "Telugu", "TE"],
  ["ml", "Malayalam", "ML"],
  ["mr", "Marathi", "MR"],
  ["bn", "Bengali", "BN"],
  ["gu", "Gujarati", "GU"],
  ["pa", "Punjabi", "PA"]
];

const detailLabels = {
  en: {
    law: "Indian law involved",
    constitutional: "Constitutional right involved",
    steps: "Steps to follow",
    documents: "Required documents",
    emergency: "Emergency contacts if needed",
    disclaimer: "Disclaimer",
    issueDetails: "Legal issue details",
    use112: "Use 112 if there is immediate danger.",
    saved: "Saved to dashboard."
  },
  hi: {
    law: "लागू भारतीय कानून",
    constitutional: "संबंधित संवैधानिक अधिकार",
    steps: "पालन करने के कदम",
    documents: "जरूरी दस्तावेज",
    emergency: "जरूरत पड़ने पर आपात संपर्क",
    disclaimer: "अस्वीकरण",
    issueDetails: "कानूनी समस्या विवरण",
    use112: "तुरंत खतरा हो तो 112 का उपयोग करें.",
    saved: "डैशबोर्ड में सहेजा गया."
  },
  kn: {
    law: "ಸಂಬಂಧಿತ ಭಾರತೀಯ ಕಾನೂನು",
    constitutional: "ಸಂಬಂಧಿತ ಸಂವಿಧಾನಿಕ ಹಕ್ಕು",
    steps: "ಅನುಸರಿಸಬೇಕಾದ ಹಂತಗಳು",
    documents: "ಅಗತ್ಯ ದಾಖಲೆಗಳು",
    emergency: "ಅಗತ್ಯವಿದ್ದರೆ ತುರ್ತು ಸಂಪರ್ಕಗಳು",
    disclaimer: "ಹಕ್ಕು ನಿರಾಕರಣೆ",
    issueDetails: "ಕಾನೂನು ಸಮಸ್ಯೆಯ ವಿವರಗಳು",
    use112: "ತಕ್ಷಣದ ಅಪಾಯವಿದ್ದರೆ 112 ಬಳಸಿ.",
    saved: "ಡ್ಯಾಶ್ಬೋರ್ಡ್‌ಗೆ ಉಳಿಸಲಾಗಿದೆ."
  },
  ta: {
    law: "சம்பந்தப்பட்ட இந்திய சட்டம்",
    constitutional: "சம்பந்தப்பட்ட அரசியலமைப்பு உரிமை",
    steps: "பின்பற்ற வேண்டிய படிகள்",
    documents: "தேவையான ஆவணங்கள்",
    emergency: "தேவைப்பட்டால் அவசர தொடர்புகள்",
    disclaimer: "பொறுப்புத்துறப்பு",
    issueDetails: "சட்ட சிக்கல் விவரங்கள்",
    use112: "உடனடி ஆபத்து இருந்தால் 112 ஐ பயன்படுத்தவும்.",
    saved: "டாஷ்போர்டில் சேமிக்கப்பட்டது."
  },
  te: {
    law: "సంబంధిత భారతీయ చట్టం",
    constitutional: "సంబంధిత రాజ్యాంగ హక్కు",
    steps: "అనుసరించాల్సిన దశలు",
    documents: "అవసరమైన పత్రాలు",
    emergency: "అవసరమైతే అత్యవసర సంప్రదింపులు",
    disclaimer: "నిరాకరణ",
    issueDetails: "న్యాయ సమస్య వివరాలు",
    use112: "తక్షణ ప్రమాదం ఉంటే 112 ఉపయోగించండి.",
    saved: "డ్యాష్‌బోర్డ్‌కు సేవ్ అయింది."
  },
  ml: {
    law: "ബന്ധപ്പെട്ട ഇന്ത്യൻ നിയമം",
    constitutional: "ബന്ധപ്പെട്ട ഭരണഘടനാ അവകാശം",
    steps: "പിന്തുടരേണ്ട ഘട്ടങ്ങൾ",
    documents: "ആവശ്യമായ രേഖകൾ",
    emergency: "ആവശ്യമെങ്കിൽ അടിയന്തര ബന്ധങ്ങൾ",
    disclaimer: "നിരാകരണം",
    issueDetails: "നിയമ പ്രശ്ന വിശദാംശങ്ങൾ",
    use112: "ഉടൻ അപകടമുണ്ടെങ്കിൽ 112 ഉപയോഗിക്കുക.",
    saved: "ഡാഷ്ബോർഡിൽ സംരക്ഷിച്ചു."
  },
  mr: {
    law: "लागू भारतीय कायदा",
    constitutional: "संबंधित घटनात्मक अधिकार",
    steps: "पाळावयाची पावले",
    documents: "आवश्यक कागदपत्रे",
    emergency: "गरज असल्यास आपत्कालीन संपर्क",
    disclaimer: "अस्वीकरण",
    issueDetails: "कायदेशीर समस्येचे तपशील",
    use112: "तातडीचा धोका असल्यास 112 वापरा.",
    saved: "डॅशबोर्डमध्ये जतन केले."
  },
  bn: {
    law: "সংশ্লিষ্ট ভারতীয় আইন",
    constitutional: "সংশ্লিষ্ট সাংবিধানিক অধিকার",
    steps: "অনুসরণ করার ধাপ",
    documents: "প্রয়োজনীয় নথি",
    emergency: "প্রয়োজন হলে জরুরি যোগাযোগ",
    disclaimer: "দায়বদ্ধতা অস্বীকার",
    issueDetails: "আইনি সমস্যার বিবরণ",
    use112: "তাৎক্ষণিক বিপদ থাকলে 112 ব্যবহার করুন.",
    saved: "ড্যাশবোর্ডে সংরক্ষিত."
  },
  gu: {
    law: "સંબંધિત ભારતીય કાયદો",
    constitutional: "સંબંધિત બંધારણીય અધિકાર",
    steps: "અનુસરવાના પગલા",
    documents: "જરૂરી દસ્તાવેજો",
    emergency: "જરૂર હોય તો તાત્કાલિક સંપર્ક",
    disclaimer: "અસ્વીકરણ",
    issueDetails: "કાનૂની સમસ્યાની વિગતો",
    use112: "તાત્કાલિક જોખમ હોય તો 112 નો ઉપયોગ કરો.",
    saved: "ડેશબોર્ડમાં સાચવ્યું."
  },
  pa: {
    law: "ਸੰਬੰਧਿਤ ਭਾਰਤੀ ਕਾਨੂੰਨ",
    constitutional: "ਸੰਬੰਧਿਤ ਸੰਵਿਧਾਨਕ ਅਧਿਕਾਰ",
    steps: "ਪਾਲਣ ਕਰਨ ਵਾਲੇ ਕਦਮ",
    documents: "ਲੋੜੀਂਦੇ ਦਸਤਾਵੇਜ਼",
    emergency: "ਲੋੜ ਪੈਣ ਤੇ ਐਮਰਜੈਂਸੀ ਸੰਪਰਕ",
    disclaimer: "ਅਸਵੀਕਰਨ",
    issueDetails: "ਕਾਨੂੰਨੀ ਮੁੱਦੇ ਦੇ ਵੇਰਵੇ",
    use112: "ਤੁਰੰਤ ਖਤਰਾ ਹੋਵੇ ਤਾਂ 112 ਵਰਤੋ.",
    saved: "ਡੈਸ਼ਬੋਰਡ ਵਿੱਚ ਸੰਭਾਲਿਆ."
  }
};

const categoryText = {
  kn: {
    "family-issues": {
      description: "ವಿಚ್ಛೇದನ, ಮಕ್ಕಳ ಪಾಲನೆ, ಮದುವೆ",
      explanation:
        "ಕುಟುಂಬ ಸಂಬಂಧಿತ ವಿಷಯಗಳಲ್ಲಿ ಮದುವೆ ನೋಂದಣಿ, ವಿಚ್ಛೇದನ, ಜೀವನಾಂಶ, ಮಕ್ಕಳ ಪಾಲನೆ, ದತ್ತು ಮತ್ತು ಗೃಹ ಸಂಬಂಧಿತ ಸಮಸ್ಯೆಗಳು ಸೇರಬಹುದು. ಮೊದಲು ದಾಖಲೆಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ, ಮಧ್ಯಸ್ಥಿಕೆ, ಕುಟುಂಬ ನ್ಯಾಯಾಲಯ ಅಥವಾ ರಕ್ಷಣಾ ಸೇವೆ ಯಾವುದು ಬೇಕು ಎಂದು ತಿಳಿದುಕೊಳ್ಳಿ.",
      constitutionalRight:
        "ಅನುಚ್ಛೇದ 14 ಕಾನೂನಿನ ಮುಂದೆ ಸಮಾನತೆಯನ್ನು ರಕ್ಷಿಸುತ್ತದೆ ಮತ್ತು ಅನುಚ್ಛೇದ 21 ಗೌರವ, ಜೀವನ ಮತ್ತು ವೈಯಕ್ತಿಕ ಸ್ವಾತಂತ್ರ್ಯವನ್ನು ರಕ್ಷಿಸುತ್ತದೆ."
    },
    "property-disputes": {
      description: "ಜಮೀನು, ಮಾಲೀಕತ್ವ, ಗಡಿ ವಿವಾದಗಳು",
      explanation:
        "ಆಸ್ತಿ ವಿವಾದಗಳು ಮಾಲೀಕತ್ವ, ಗಡಿ, ವಾರಸತ್ವ, ಅಕ್ರಮ ಆಕ್ರಮಣ, ಮಾರಾಟ ಒಪ್ಪಂದ ಅಥವಾ ಭೂ ದಾಖಲೆಗಳಿಗೆ ಸಂಬಂಧಿಸಿರಬಹುದು. ದಾಖಲೆಗಳು ಮತ್ತು ಸ್ಥಳೀಯ ಭೂ ದಾಖಲೆಗಳು ಮುಖ್ಯ.",
      constitutionalRight: "ಅನುಚ್ಛೇದ 300A ಪ್ರಕಾರ ಕಾನೂನಿನ ಅಧಿಕಾರವಿಲ್ಲದೆ ಯಾರನ್ನೂ ಆಸ್ತಿಯಿಂದ ವಂಚಿಸಲಾಗುವುದಿಲ್ಲ."
    },
    "consumer-complaints": {
      description: "ರಿಫಂಡ್, ದೋಷಪೂರಿತ ವಸ್ತುಗಳು, ಸೇವಾ ಕೊರತೆ",
      explanation:
        "ಗ್ರಾಹಕ ದೂರುಗಳಲ್ಲಿ ದೋಷಪೂರಿತ ವಸ್ತು, ಕೆಟ್ಟ ಸೇವೆ, ತಪ್ಪು ಜಾಹೀರಾತು, ರಿಫಂಡ್ ವಿಳಂಬ ಮತ್ತು ಹೆಚ್ಚುವರಿ ಶುಲ್ಕ ಸೇರಬಹುದು.",
      constitutionalRight: "ಅನುಚ್ಛೇದ 14 ಸಮಾನ ಕಾನೂನು ರಕ್ಷಣೆಯನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ; ಗ್ರಾಹಕ ಕಾನೂನು ನ್ಯಾಯಸಮ್ಮತ ಪರಿಹಾರ ಒದಗಿಸುತ್ತದೆ."
    },
    "women-safety": {
      description: "ಕಿರುಕುಳ, ಹಿಂಸೆ, ಸುರಕ್ಷತೆ",
      explanation:
        "ಮಹಿಳಾ ಸುರಕ್ಷತಾ ವಿಷಯಗಳಲ್ಲಿ ಗೃಹ ಹಿಂಸೆ, ಹಿಂಬಾಲಿಸುವಿಕೆ, ಕೆಲಸದ ಸ್ಥಳದ ಕಿರುಕುಳ, ವರದಕ್ಷಿಣೆ ಕಿರುಕುಳ, ಬೆದರಿಕೆ ಮತ್ತು ಆನ್‌ಲೈನ್ ದೌರ್ಜನ್ಯ ಸೇರಬಹುದು. ತಕ್ಷಣದ ಸುರಕ್ಷತೆ ಮೊದಲ ಆದ್ಯತೆ.",
      constitutionalRight: "ಅನುಚ್ಛೇದ 14, 15 ಮತ್ತು 21 ಸಮಾನತೆ, ಭೇದಭಾವ ನಿಷೇಧ, ಗೌರವ ಮತ್ತು ವೈಯಕ್ತಿಕ ಸ್ವಾತಂತ್ರ್ಯವನ್ನು ರಕ್ಷಿಸುತ್ತವೆ."
    },
    "police-fir-help": {
      description: "FIR, ದೂರುಗಳು, ಬಂಧನ ಸಹಾಯ",
      explanation:
        "FIR ನೋಂದಣಿ, ಪೊಲೀಸ್ ದೂರು, ಬೆದರಿಕೆ, ಬಂಧನ, ಅಥವಾ ದೂರು ಸ್ವೀಕರಿಸಲು ನಿರಾಕರಣೆ ವಿಷಯಗಳಲ್ಲಿ ಪೊಲೀಸ್ ಸಹಾಯ ಬೇಕಾಗಬಹುದು.",
      constitutionalRight: "ಅನುಚ್ಛೇದ 21 ಜೀವನ ಮತ್ತು ಸ್ವಾತಂತ್ರ್ಯವನ್ನು ರಕ್ಷಿಸುತ್ತದೆ. ಅನುಚ್ಛೇದ 22 ಬಂಧನದ ವಿರುದ್ಧ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ."
    },
    "employment-issues": {
      description: "ಸಂಬಳ, ಕೆಲಸದಿಂದ ತೆಗೆದುಹಾಕುವುದು, ಕಾರ್ಮಿಕ ಹಕ್ಕುಗಳು",
      explanation:
        "ಉದ್ಯೋಗ ಸಮಸ್ಯೆಗಳಲ್ಲಿ ಬಾಕಿ ಸಂಬಳ, ಅಕ್ರಮ ವಜಾ, ಸುರಕ್ಷಿತ ಕೆಲಸದ ಸ್ಥಳ, ಒಪ್ಪಂದ ವಿವಾದ, PF ಮತ್ತು ಮೂಲಭೂತ ಕಾರ್ಮಿಕ ಹಕ್ಕುಗಳು ಸೇರಬಹುದು.",
      constitutionalRight: "ಅನುಚ್ಛೇದ 14 ಸಮಾನತೆಯನ್ನು ರಕ್ಷಿಸುತ್ತದೆ ಮತ್ತು ಅನುಚ್ಛೇದ 23 ಬಲವಂತದ ಕಾರ್ಮಿಕತೆಯನ್ನು ನಿಷೇಧಿಸುತ್ತದೆ."
    },
    "tenant-rent-issues": {
      description: "ಬಾಡಿಗೆ, ಠೇವಣಿ, ಹೊರಹಾಕುವಿಕೆ",
      explanation:
        "ಬಾಡಿಗೆ ಸಮಸ್ಯೆಗಳಲ್ಲಿ ಹೊರಹಾಕುವ ಬೆದರಿಕೆ, ಠೇವಣಿ ಮರುಪಾವತಿ, ರಿಪೇರಿ, ಬಾಡಿಗೆ ಏರಿಕೆ, ಲಾಕ್‌ಔಟ್ ಮತ್ತು ಒಪ್ಪಂದದ ಅಸ್ಪಷ್ಟ ನಿಯಮಗಳು ಸೇರಬಹುದು.",
      constitutionalRight: "ಅನುಚ್ಛೇದ 21 ಅನ್ನು ನ್ಯಾಯಾಲಯಗಳು ಗೌರವ ಮತ್ತು ಆಶ್ರಯದ ಅಂಶಗಳೊಂದಿಗೆ ವ್ಯಾಖ್ಯಾನಿಸಿವೆ."
    },
    "accident-compensation": {
      description: "ಕ್ಲೇಮ್, ವಿಮೆ, ಅಪಘಾತ ಪರಿಹಾರ",
      explanation:
        "ಅಪಘಾತ ಪರಿಹಾರದಲ್ಲಿ ವೈದ್ಯಕೀಯ ವೆಚ್ಚ, ಆದಾಯ ನಷ್ಟ, ಅಂಗವೈಕಲ್ಯ, ವಾಹನ ಹಾನಿ, ವಿಮೆ ಮತ್ತು ಮೋಟಾರ್ ಅಪಘಾತ ನ್ಯಾಯಮಂಡಳಿ ದಾವೆಗಳು ಸೇರಬಹುದು.",
      constitutionalRight: "ಅನುಚ್ಛೇದ 21 ಜೀವನ ಮತ್ತು ತುರ್ತು ವೈದ್ಯಕೀಯ ನೆರವು ಪಡೆಯುವ ಹಕ್ಕನ್ನು ರಕ್ಷಿಸುತ್ತದೆ."
    },
    "cyber-crime": {
      description: "ಆನ್‌ಲೈನ್ ಮೋಸ, UPI ಮೋಸ, ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮ ದೌರ್ಜನ್ಯ",
      explanation:
        "ಸೈಬರ್ ಅಪರಾಧಗಳಲ್ಲಿ ಆನ್‌ಲೈನ್ ಮೋಸ, UPI ಅಥವಾ ಬ್ಯಾಂಕ್ ವಂಚನೆ, ಗುರುತು ಕಳವು, ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮ ಕಿರುಕುಳ, ನಕಲಿ ಪ್ರೊಫೈಲ್ ಮತ್ತು ಹ್ಯಾಕಿಂಗ್ ಸೇರಬಹುದು.",
      constitutionalRight: "ಅನುಚ್ಛೇದ 21 ಗೌಪ್ಯತೆ, ಗೌರವ ಮತ್ತು ವೈಯಕ್ತಿಕ ಸ್ವಾತಂತ್ರ್ಯವನ್ನು ರಕ್ಷಿಸುತ್ತದೆ."
    },
    "senior-citizen-rights": {
      description: "ಪೋಷಣೆ, ರಕ್ಷಣೆ, ಹಿರಿಯರ ಹಕ್ಕುಗಳು",
      explanation:
        "ಹಿರಿಯ ನಾಗರಿಕರು ಪೋಷಣೆ, ದೌರ್ಜನ್ಯದಿಂದ ರಕ್ಷಣೆ, ಆಸ್ತಿ ಸಹಾಯ, ವೈದ್ಯಕೀಯ ನೆರವು ಮತ್ತು ನಿರ್ಲಕ್ಷ್ಯದಿಂದ ಪರಿಹಾರ ಕೇಳಬಹುದು.",
      constitutionalRight: "ಅನುಚ್ಛೇದ 21 ಗೌರವ ಮತ್ತು ಜೀವನವನ್ನು ರಕ್ಷಿಸುತ್ತದೆ; ಅನುಚ್ಛೇದ 41 ವೃದ್ಧಾಪ್ಯ ಸಹಾಯಕ್ಕೆ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತದೆ."
    },
    "rti-help": {
      description: "ಮಾಹಿತಿ ಹಕ್ಕು ಅರ್ಜಿ",
      explanation:
        "RTI ನಾಗರಿಕರಿಗೆ ಸರ್ಕಾರಿ ದಾಖಲೆಗಳು, ನಿರ್ಧಾರಗಳು, ಯೋಜನೆಗಳು, ವೆಚ್ಚ ಮತ್ತು ಸೇವೆಗಳ ಬಗ್ಗೆ ಸಾರ್ವಜನಿಕ ಪ್ರಾಧಿಕಾರದಿಂದ ಮಾಹಿತಿ ಕೇಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
      constitutionalRight: "ಅನುಚ್ಛೇದ 19 ಮಾತು ಮತ್ತು ಅಭಿವ್ಯಕ್ತಿ ಸ್ವಾತಂತ್ರ್ಯವನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ; ಇದರಲ್ಲಿ ಸಾರ್ವಜನಿಕ ವಿಷಯಗಳಲ್ಲಿ ತಿಳಿದುಕೊಳ್ಳುವ ಹಕ್ಕು ಸೇರಬಹುದು."
    },
    "education-rights": {
      description: "ವಿದ್ಯಾರ್ಥಿ ಹಕ್ಕುಗಳು, ಪ್ರವೇಶ ಸಮಸ್ಯೆಗಳು",
      explanation:
        "ಶಿಕ್ಷಣ ಹಕ್ಕುಗಳಲ್ಲಿ ಪ್ರವೇಶ ನಿರಾಕರಣೆ, ಶುಲ್ಕ ವಿವಾದ, ಭೇದಭಾವ, ವರ್ಗಾವಣೆ ಪ್ರಮಾಣಪತ್ರ, ಅಸುರಕ್ಷಿತ ಶಾಲಾ ಪರಿಸ್ಥಿತಿ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ಸಮಸ್ಯೆಗಳು ಸೇರಬಹುದು.",
      constitutionalRight: "ಅನುಚ್ಛೇದ 21A 6 ರಿಂದ 14 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ಉಚಿತ ಮತ್ತು ಕಡ್ಡಾಯ ಶಿಕ್ಷಣದ ಹಕ್ಕು ನೀಡುತ್ತದೆ."
    }
  }
};

const assistantLabel = () => assistantLabels[language] || assistantLabels.en;
const detail = (key) => (detailLabels[language] || detailLabels.en)[key] || detailLabels.en[key];
const languageShort = () => languageOptions.find(([code]) => code === language)?.[2] || "EN";

const localCategory = (category, field) => {
  const localized = categoryText[language]?.[category.slug]?.[field];
  return localized || category[field];
};

const get = (source, path) =>
  path.split(".").reduce((value, key) => (value && value[key] ? value[key] : undefined), source);

const t = (path, fallback = path) => get(dictionary, path) || fallback;

const loadLanguage = async () => {
  try {
    dictionary = await api(`/api/translations/${language}`);
  } catch {
    dictionary = {};
  }
};

const safeJson = (value) => {
  try {
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
};

const updateNav = () => {
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n, node.textContent);
  });
  document.querySelectorAll("[data-assistant-label]").forEach((node) => {
    node.textContent = assistantLabel();
  });

  const languageButton = document.querySelector("#languageButton");
  const languageDropdown = document.querySelector("#languageDropdown");
  if (languageButton) {
    languageButton.textContent = languageShort();
  }
  if (languageDropdown) {
    languageDropdown.innerHTML = languageOptions
      .map(
        ([code, label]) =>
          `<button type="button" class="${code === language ? "active" : ""}" data-language="${code}">${label}</button>`
      )
      .join("");
    languageDropdown.querySelectorAll("[data-language]").forEach((button) => {
      button.addEventListener("click", async (event) => {
        event.preventDefault();
        event.stopPropagation();
        language = button.dataset.language;
        localStorage.setItem("previewLanguage", language);
        languageDropdown.hidden = true;
        await loadLanguage();
        updateNav();
        await route();
        const refreshedDropdown = document.querySelector("#languageDropdown");
        if (refreshedDropdown) {
          refreshedDropdown.hidden = true;
        }
      });
    });
  }

  const authNav = document.querySelector("#authNav");
  const profileDock = document.querySelector("#profileDock");
  const user = safeJson(localStorage.getItem("previewUser"));
  const hasToken = Boolean(localStorage.getItem("previewToken"));

  if (profileDock) {
    if (user && hasToken) {
      const initials = user.name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();
      profileDock.hidden = false;
      profileDock.textContent = initials || "ME";
      profileDock.dataset.name = `${user.name} - Citizen Profile`;
    } else {
      profileDock.hidden = true;
      profileDock.textContent = "";
      delete profileDock.dataset.name;
    }
  }

  if (!authNav) return;

  if (user && hasToken) {
    authNav.innerHTML = `
      <a class="ghost" href="#/dashboard">${t("nav.dashboard", "Dashboard")}</a>
      <button class="ghost" id="logoutButton" type="button">${t("nav.logout", "Logout")}</button>
    `;
    document.querySelector("#logoutButton").addEventListener("click", () => {
      localStorage.removeItem("previewToken");
      localStorage.removeItem("previewUser");
      const profileDock = document.querySelector("#profileDock");
      if (profileDock) {
        profileDock.hidden = true;
        profileDock.textContent = "";
        delete profileDock.dataset.name;
      }
      updateNav();
      location.hash = "#/";
    });
  } else {
    authNav.innerHTML = `
      <a class="ghost" href="#/login">${t("nav.login", "Login")}</a>
      <a class="solid" href="#/signup">${t("nav.signup", "Sign Up")}</a>
    `;
  }
};

const quickIssues = [
  "Land Dispute",
  "FIR",
  "Divorce",
  "Rent Problem",
  "Consumer Complaint",
  "Accident Case",
  "Police Complaint",
  "Domestic Violence"
];

const howStepLinks = ["#/find-help", "#/ai", "#/issue/family-issues", "#/find-help", "#/documents", "#/emergency"];

const emergency = [
  ["National Emergency", "112", "All emergencies"],
  ["Police", "100", "Crime, threats, immediate police help"],
  ["Ambulance", "108", "Medical emergencies and accident response"],
  ["Fire", "101", "Fire and rescue"],
  ["Women Helpline", "1091", "Women safety and violence support"],
  ["Child Helpline", "1098", "Children in distress"],
  ["Cyber Crime Helpline", "1930", "Online financial fraud and cyber crime"],
  ["Senior Citizen Helpline", "14567", "Senior citizen support"],
  ["Mental Health Helpline KIRAN", "1800-599-0019", "Mental health support"]
];

const rights = [
  ["Article 14: Right to Equality", "Every person is equal before law and entitled to equal protection of laws in India."],
  ["Article 19: Freedom of Speech and Expression", "Citizens have key freedoms, including speech and expression, subject to reasonable restrictions."],
  ["Article 21: Right to Life and Personal Liberty", "Protects life, liberty, dignity, privacy, fair procedure, and access to urgent medical care."],
  ["Article 22: Protection Against Arrest and Detention", "Provides safeguards such as knowing grounds of arrest and consulting a lawyer."],
  ["Article 23: Protection Against Forced Labour", "Prohibits trafficking, begar, and other similar forms of forced labour."],
  ["Article 24: Protection of Children from Hazardous Work", "Prohibits employment of children below 14 years in factories, mines, and hazardous work."],
  ["Article 32: Right to Constitutional Remedies", "Allows people to approach the Supreme Court for enforcement of fundamental rights."],
  ["Article 39A: Free Legal Aid", "Directs the State to provide free legal aid so justice is not denied due to economic disability."]
];

const laws = [
  "Consumer Protection Act, 2019",
  "Protection of Women from Domestic Violence Act, 2005",
  "Right to Information Act, 2005",
  "Motor Vehicles Act, 1988",
  "Bharatiya Nyaya Sanhita, 2023",
  "Bharatiya Nagarik Suraksha Sanhita, 2023",
  "Bharatiya Sakshya Adhiniyam, 2023"
];

const pageHead = (title, description) => `
  <section class="page-head"><div class="shell">
    <p class="eyebrow">Legal Aid Navigator</p>
    <h1>${title}</h1>
    <p class="lead">${description}</p>
  </div></section>
`;

const card = (title, text, href = "") => `
  <${href ? `a href="${href}"` : "article"} class="card">
    <div class="icon">LA</div>
    <h3>${title}</h3>
    <p class="muted">${text}</p>
  </${href ? "a" : "article"}>
`;

const renderHome = () => {
  app.innerHTML = `
    <section class="hero">
      <div class="shell hero-grid">
        <div>
          <p class="eyebrow">${t("hero.subtitle", "Your Rights. Your Guide. Your Support.")}</p>
          <h1>${t("hero.title", "Legal Help, Made Simple")}</h1>
          <p class="lead">${t("hero.description", "Legal Aid Navigator for Common Citizens helps you understand your rights, find legal help, and access important resources easily in your language.")}</p>
          <div class="button-row">
            <a class="button primary" href="#/find-help">${t("buttons.startLegalHelp", "Start Legal Help")}</a>
            <a class="button ghost" href="#/ai">${assistantLabel()}</a>
          </div>
        </div>
        <div class="hero-card">
          <h2>Legal support snapshot</h2>
          <p class="muted">A guided first step for common citizen legal problems.</p>
          <div class="stats">
            <div class="stat">Rights matched<strong>Article 21</strong></div>
            <div class="stat">Emergency ready<strong>112 / 100</strong></div>
            <div class="stat">AI triage<strong>Rule-based</strong></div>
            <div class="stat">Documents<strong>8 formats</strong></div>
          </div>
        </div>
      </div>
    </section>
    <section class="shell search-panel panel">
      <div class="search-row">
        <input id="search" placeholder="${t("search.placeholder", "Search your legal issue...")}" />
        <button class="button dark" id="searchButton">Search</button>
      </div>
      <div class="chips">${quickIssues.map((item) => `<button class="chip" data-query="${item}">${item}</button>`).join("")}</div>
    </section>
    <section class="shell section">
      <div class="section-title">
        <p class="eyebrow">Legal categories</p>
        <h2>${t("home.helpTitle", "How Can We Help You?")}</h2>
        <p>${t("home.helpSubtitle", "Choose a common issue and get clear first steps, documents, law involved, and emergency contacts.")}</p>
      </div>
      <div class="grid cols-4">${categories.map((item) => card(item.translationKey ? t(`categories.${item.translationKey}`, item.title) : item.title, localCategory(item, "description"), `#/issue/${item.slug}`)).join("")}</div>
    </section>
    <section class="shell section">
      <div class="grid cols-3">${["how.step1", "how.step2", "how.step3", "how.step4", "how.step5", "how.step6"].map((step, index) => card(`Step ${index + 1}`, t(step), howStepLinks[index])).join("")}</div>
    </section>
  `;

  document.querySelectorAll("[data-query]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector("#search").value = button.dataset.query;
    });
  });
  document.querySelector("#searchButton").addEventListener("click", () => {
    const value = document.querySelector("#search").value.toLowerCase();
    const match = categories.find((item) => `${item.title} ${item.description}`.toLowerCase().includes(value));
    location.hash = match ? `#/issue/${match.slug}` : "#/find-help";
  });
};

const renderFindHelp = () => {
  app.innerHTML = `
    ${pageHead(t("pages.findHelpTitle", "Find Legal Help"), "Search common legal problems, understand first steps, and prepare before visiting local legal aid services.")}
    <section class="shell section layout">
      <aside class="panel card">
        <h2>Where to go</h2>
        <ul class="list">
          <li>District Legal Services Authority at the district court complex</li>
          <li>Legal aid clinics in courts, colleges, and NGOs</li>
          <li>Police station for urgent FIR or safety issues</li>
          <li>Labour, revenue, rent, or education authority for local disputes</li>
        </ul>
      </aside>
      <div class="grid cols-2">${categories.map((item) => card(item.translationKey ? t(`categories.${item.translationKey}`, item.title) : item.title, localCategory(item, "description"), `#/issue/${item.slug}`)).join("")}</div>
    </section>
  `;
};

const renderIssue = async (slug) => {
  const { category } = await api(`/api/legal/categories/${slug}`);
  const title = category.translationKey ? t(`categories.${category.translationKey}`, category.title) : category.title;
  const description = localCategory(category, "description");
  const explanation = localCategory(category, "explanation");
  const constitutionalRight = localCategory(category, "constitutionalRight");
  app.innerHTML = `
    ${pageHead(title, description)}
    <section class="shell section layout">
      <aside class="panel card">
        <h2>${title}</h2>
        <p class="muted">${explanation}</p>
        <button class="button primary" id="saveIssue">${t("buttons.saveIssue", "Save Issue")}</button>
        <p id="saveMessage" class="muted"></p>
      </aside>
      <div class="grid">
        ${card(detail("law"), category.law)}
        ${card(detail("constitutional"), constitutionalRight)}
        ${listPanel(detail("steps"), category.steps)}
        ${listPanel(detail("documents"), category.requiredDocuments)}
        ${listPanel(detail("emergency"), category.emergencyContacts.length ? category.emergencyContacts.map((item) => `${item.name}: ${item.phone}`) : [detail("use112")])}
        <div class="notice"><strong>${detail("disclaimer")}:</strong> ${category.disclaimer}</div>
      </div>
    </section>
  `;
  document.querySelector("#saveIssue").addEventListener("click", async () => {
    try {
      await api("/api/saved-issues", {
        method: "POST",
        body: JSON.stringify({ categorySlug: category.slug, categoryTitle: title, guidance: explanation })
      });
      document.querySelector("#saveMessage").textContent = detail("saved");
    } catch {
      location.hash = "#/login";
    }
  });
};

const listPanel = (title, items) => `
  <article class="card">
    <h3>${title}</h3>
    <ul class="list">${items.map((item) => `<li>${item}</li>`).join("")}</ul>
  </article>
`;

const linkedListPanel = (title, items, emptyText) => `
  <article class="card linked-list">
    <h3>${title}</h3>
    <ul class="list">${
      items.length
        ? items.map((item) => `<li><a href="${item.href}">${item.label}</a></li>`).join("")
        : `<li>${emptyText}</li>`
    }</ul>
  </article>
`;

const renderRights = () => {
  app.innerHTML = `
    ${pageHead(t("pages.rightsTitle", "Know Your Rights"), "Citizen-friendly overview of important constitutional protections and common Indian laws.")}
    <section class="shell section">
      <div class="grid cols-2">${rights.map(([title, text]) => card(title, text)).join("")}</div>
      <div class="panel card" style="margin-top:24px">
        <h2>Important Indian laws</h2>
        <ul class="list">${laws.map((law) => `<li>${law}</li>`).join("")}</ul>
      </div>
    </section>
  `;
};

const renderDocuments = () => {
  app.innerHTML = `
    ${pageHead(t("pages.documentsTitle", "Legal Documents"), "Use simple legal formats and checklists for common citizen needs.")}
    <section class="shell section layout">
      <div class="grid">${documents.map((doc) => `<button class="card" data-doc="${doc.slug}"><h3>${doc.title}</h3><p class="muted">${doc.description}</p></button>`).join("")}</div>
      <aside class="panel card" id="docPreview"><p class="muted">Select a document to preview.</p></aside>
    </section>
  `;
  document.querySelectorAll("[data-doc]").forEach((button) => {
    button.addEventListener("click", () => {
      const doc = documents.find((item) => item.slug === button.dataset.doc);
      document.querySelector("#docPreview").innerHTML = `
        <h2>${doc.title}</h2>
        <pre>${doc.template.join("\n")}</pre>
        <button class="button primary" id="downloadDoc">${t("buttons.downloadTemplate", "Download Template")}</button>
      `;
      document.querySelector("#downloadDoc").addEventListener("click", async () => {
        await api(`/api/documents/${doc.slug}/download`, { method: "POST" });
        const blob = new Blob([`${doc.title}\n\n${doc.template.join("\n")}`], { type: "text/plain" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `${doc.slug}.txt`;
        link.click();
      });
    });
  });
};

const renderAi = () => {
  app.innerHTML = `
    ${pageHead(assistantLabel(), "Ask practical questions about Indian constitutional rights, criminal law, family law, property, consumer, labour, cyber crime, RTI, accident claims, and emergency legal steps.")}
    <section class="shell section layout">
      <aside class="panel card">
        <h2>Try quick questions</h2>
        <div class="chips">${quickIssues.map((item) => `<button class="chip" data-ask="${item}">${item}</button>`).join("")}</div>
        <p class="notice">This platform provides basic legal information, not professional legal advice. Please consult a qualified lawyer for serious cases.</p>
      </aside>
      <div class="panel card">
        <div class="chat" id="chat"><div class="bubble assistant">Hello. I am your Legal Assistant. Tell me the real-life legal problem, place, urgency, and documents you have.</div></div>
        <form class="search-row" id="chatForm" style="margin-top:14px">
          <input id="chatInput" placeholder="Describe your legal issue..." />
          <button class="button primary">Send</button>
        </form>
      </div>
    </section>
  `;
  const ask = async (message) => {
    if (!message.trim()) return;
    const chat = document.querySelector("#chat");
    chat.insertAdjacentHTML("beforeend", `<div class="bubble user">${message}</div>`);
    const data = await api("/api/ai/chat", { method: "POST", body: JSON.stringify({ message }) });
    chat.insertAdjacentHTML("beforeend", `<div class="bubble assistant">${data.message}</div>`);
    chat.scrollTop = chat.scrollHeight;
  };
  document.querySelector("#chatForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = document.querySelector("#chatInput");
    ask(input.value);
    input.value = "";
  });
  document.querySelectorAll("[data-ask]").forEach((button) => button.addEventListener("click", () => ask(button.dataset.ask)));
};

const renderEmergency = () => {
  app.innerHTML = `
    ${pageHead(t("pages.emergencyTitle", "Emergency Help"), t("emergency.heading", "Emergency contacts for immediate help."))}
    <section class="shell section">
      <div class="grid cols-3">${emergency.map(([name, phone, text]) => `<article class="card"><div class="icon">!</div><h3>${name}</h3><p class="muted">${text}</p><a class="button primary" href="tel:${phone}">${phone}</a></article>`).join("")}</div>
      <div class="grid cols-2" style="margin-top:24px">
        ${card("National Legal Services Authority", "Contact your District Legal Services Authority or visit the NALSA legal aid system for free legal services eligibility and support.")}
        ${card("Karnataka State Legal Services Authority", "Sample state contact section for local legal aid clinics, Lok Adalat, and lawyer assistance.")}
      </div>
    </section>
  `;
};

const renderContact = () => {
  app.innerHTML = `
    ${pageHead(t("pages.contactTitle", "Contact Us"), "Send a message for platform support, feedback, or legal aid navigation help.")}
    <section class="shell section layout">
      <aside class="panel card"><h2>Support</h2><p class="muted">support@legalaidnavigator.local</p><p class="muted">India-focused legal information with Karnataka sample sections.</p></aside>
      <form class="panel card form" id="contactForm">
        <input name="name" placeholder="Name" required />
        <input name="email" type="email" placeholder="Email" required />
        <input name="subject" placeholder="Subject" required />
        <textarea name="message" placeholder="Message" required></textarea>
        <button class="button primary">Send</button>
        <p id="contactStatus" class="muted"></p>
      </form>
    </section>
  `;
  document.querySelector("#contactForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    await api("/api/contact", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(event.target))) });
    document.querySelector("#contactStatus").textContent = "Your message has been received.";
    event.target.reset();
  });
};

const renderAuth = (mode) => {
  const isSignup = mode === "signup";
  app.innerHTML = `
    ${pageHead(isSignup ? t("pages.signupTitle", "Create Account") : t("pages.loginTitle", "Login"), "Use a preview account to test saved issues and dashboard features.")}
    <section class="shell section">
      <form class="panel card form" id="authForm" style="max-width:560px;margin:auto">
        ${isSignup ? '<input name="name" placeholder="Name" required />' : ""}
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" required />
        ${isSignup ? '<input name="confirmPassword" type="password" placeholder="Confirm Password" required />' : ""}
        <button class="button primary">${isSignup ? t("nav.signup", "Sign Up") : t("nav.login", "Login")}</button>
        <p id="authStatus" class="muted"></p>
      </form>
    </section>
  `;
  document.querySelector("#authForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const data = await api(`/api/auth/${isSignup ? "signup" : "login"}`, {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(new FormData(event.target)))
      });
      localStorage.setItem("previewToken", data.token);
      localStorage.setItem("previewUser", JSON.stringify(data.user));
      updateNav();
      location.hash = "#/dashboard";
    } catch (error) {
      document.querySelector("#authStatus").textContent = error.message;
    }
  });
};

const renderDashboard = async () => {
  const [profile, saved, chatData, downloadData] = await Promise.all([
    api("/api/user/profile"),
    api("/api/saved-issues"),
    api("/api/ai/chats"),
    api("/api/documents/downloads/me")
  ]);
  app.innerHTML = `
    ${pageHead(`Welcome ${profile.user.name}`, profile.user.email)}
    <section class="shell section">
      <div class="grid cols-4">
        ${card("Project Status", "Active preview server is running.")}
        ${card("Start Legal Help", "Choose a category and get guided next steps.", "#/find-help")}
        ${card(assistantLabel(), "Ask about rights, laws, documents, and practical next steps.", "#/ai")}
        ${card("Legal Documents", "Open FIR, RTI, consumer, rental, and other formats.", "#/documents")}
      </div>
      <div class="grid cols-3" style="margin-top:24px">
        ${linkedListPanel(
          "Saved legal issues",
          saved.savedIssues.map((item) => ({ label: item.categoryTitle, href: `#/issue/${item.categorySlug}` })),
          "No saved legal issues yet."
        )}
        ${linkedListPanel(
          "Recent Legal Assistant chats",
          chatData.chats.map((item) => ({ label: item.category, href: "#/ai" })),
          "No recent Legal Assistant chats yet."
        )}
        ${linkedListPanel(
          "Downloaded documents",
          downloadData.downloads.map((item) => ({ label: item.documentTitle, href: "#/documents" })),
          "No downloaded documents yet."
        )}
      </div>
    </section>
  `;
};

const route = async () => {
  updateNav();
  const hash = location.hash || "#/";
  try {
    if (hash === "#/") return renderHome();
    if (hash === "#/find-help") return renderFindHelp();
    if (hash.startsWith("#/issue/")) return renderIssue(hash.replace("#/issue/", ""));
    if (hash === "#/rights") return renderRights();
    if (hash === "#/documents") return renderDocuments();
    if (hash === "#/ai") return renderAi();
    if (hash === "#/emergency") return renderEmergency();
    if (hash === "#/contact") return renderContact();
    if (hash === "#/login") return renderAuth("login");
    if (hash === "#/signup") return renderAuth("signup");
    if (hash === "#/dashboard") return renderDashboard();
    renderHome();
  } catch (error) {
    app.innerHTML = `<section class="shell section"><div class="notice">${error.message}</div></section>`;
  }
};

const boot = async () => {
  const languageButton = document.querySelector("#languageButton");
  const languageDropdown = document.querySelector("#languageDropdown");
  if (languageButton && languageDropdown) {
    languageButton.addEventListener("click", () => {
      languageDropdown.hidden = !languageDropdown.hidden;
    });
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".language-control")) {
        languageDropdown.hidden = true;
      }
    });
  }
  await loadLanguage();
  updateNav();
  const data = await api("/api/legal/categories");
  const docData = await api("/api/documents");
  categories = data.categories;
  documents = docData.documents;
  window.addEventListener("hashchange", route);
  route();
};

boot();
