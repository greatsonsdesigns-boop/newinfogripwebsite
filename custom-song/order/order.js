(function () {
  'use strict';

  const CUSTOM_SONG_API_URL = 'https://script.google.com/macros/s/AKfycbziTp8sI0w9wcqO-ddMyGCDqSyuQHIFIpHcq3-6k2AMpDJCO45xVdKutlPZFSYeGA-D/exec';
  const CHECKOUT_URL = '/custom-song/checkout/';
  const ORDER_STORAGE_KEY = 'infogrip_custom_song_order';
  const OFFER_PRICE = 999;

  /* ============================================================
     I18N — central translation dictionary
     Keys map to data-i18n / data-i18n-ph attributes in HTML.
     ============================================================ */
  const I18N = {
    en: {
      introBadge: '₹999 • Custom Song • Personal Team Assistance',
      introTitle: 'Share a few details to create your Professional Song',
      introSub: 'Just 2 minutes of basic info — our team handles the rest.',
      step1Label: 'Your Info', step2Label: 'Song Preferences', step3Label: 'Confirm',
      s1Title: 'Your Information', s1Helper: 'Basic details so we can prepare your song correctly.',
      stateLabel: 'Select Your State', statePlaceholder: 'Select state', stateSearch: 'Search state...',
      stateError: 'Please select your state.',
      langLabel: 'Choose Language',
      nameLabel: 'Your Full Name', namePlaceholder: 'e.g. — Mahendra Singh', nameError: 'Please enter your name.',
      positionLabel: 'Political Position', positionPlaceholder: 'Select position', positionSearch: 'Search position...',
      positionError: 'Please select your position.',
      otherDesignationLabel: 'Your Designation', otherDesignationPlaceholder: 'Enter your designation',
      otherDesignationError: 'Please enter your designation.',
      gramPanchayatLabel: 'Gram Panchayat', gramPanchayatPlaceholder: 'e.g. — Gram Panchayat Bagru',
      gramPanchayatError: 'Please enter your Gram Panchayat name.',
      partyLabel: 'Party', partyPlaceholder: 'Select party', partySearch: 'Search party...',
      partyError: 'Please select your party.',
      otherPartyLabel: 'Party Name', otherPartyPlaceholder: 'Enter your party name',
      otherPartyError: 'Please enter your party name.',
      whatsappLabel: 'WhatsApp Number', whatsappPlaceholder: '10-digit mobile number',
      whatsappHelper: 'Our team will contact you on this number.', whatsappError: 'Please enter a valid 10-digit mobile number.',
      areaLabel: 'Your Area', areaPlaceholder: 'e.g. — Jaipur, Rajasthan',
      nextBtn: 'Next', backBtn: 'Back',
      s2Title: 'Song Preferences', s2Helper: 'Tell us your preferences — our team handles the rest.',
      musicStyleLabel: 'Select Your Music Style', musicStyleError: 'Please select a music style.',
      songFocusLabel: 'What is the main focus of your song?', songFocusError: 'Please select the song focus.',
      songPurposeLabel: 'What is the purpose of your song?', songPurposeError: 'Please select the song purpose.',
      otherPurposePlaceholder: 'Enter other purpose (optional)',
      specialLabel: 'Any special message?', specialPlaceholder: 'e.g. — a slogan, village name, or your message...',
      s3Title: 'Review & Confirm', s3Helper: 'Check your details before payment.',
      reviewInfoTitle: 'Your Information', reviewSongTitle: 'Song Preferences', editBtn: 'Edit',
      reassureTitle: 'Our team handles the rest 🎵', reassureText1: 'You don\'t need to write lyrics or provide music details.',
      reassureText2: 'After payment, our team will call you for the required details.',
      priceBadge: 'Special Price', priceTitle: 'Your Custom Professional Song for ₹999',
      feat1: 'Based on your name', feat2: 'Based on your identity', feat3: 'Custom Lyrics',
      feat4: 'Professional Music & Voice', feat5: 'Quality Checked Final Song',
      consent1: 'I confirm the information given is correct and understand this is a Custom Song Service.',
      consent2: 'I agree that Custom Song production may begin based on my information after payment.',
      consentError: 'Both consents are required to proceed.',
      submitBtn: 'Get My Song for ₹999', trustSecure: 'Secure Payment', trustSimple: 'Simple Process',
      trustSupport: 'Personal Team Assistance', stickyCta: 'Order Now',
      ddNoResult: 'No results found',
      stepMobileLabel1: 'Your Info', stepMobileLabel2: 'Song Preferences', stepMobileLabel3: 'Confirm',
      grpSenior: 'Senior Political Leadership', grpLocal: 'Local Political Leadership', grpOther: 'Other',
      loadingText: 'Preparing your order...',
      networkError: 'Something went wrong. Please try again in a moment.',
      errName: 'Please enter your name.', errPosition: 'Please select your position.',
      errMobile: 'Please enter a valid 10-digit mobile number.',
      errGram: 'Please enter your Gram Panchayat name.',
      errFocus: 'Please select the song focus.', errStyle: 'Please select a music style.',
      errPurpose: 'Please select the song purpose.', errParty: 'Please select your party.',
      errOtherParty: 'Please enter your party name.', errOtherDesig: 'Please enter your designation.',
      errState: 'Please select your state.',
      summaryName: 'Name', summaryPosition: 'Position', summaryParty: 'Party', summaryState: 'State',
      summaryMobile: 'WhatsApp', summaryArea: 'Area', summaryGram: 'Gram Panchayat',
      summaryStyle: 'Music Style', summaryFocus: 'Song Focus', summaryPurpose: 'Song Purpose',
      summaryMessage: 'Special Message'
    },
    hi: {
      introBadge: '₹999 • Custom Song • Personal Team Assistance',
      introTitle: 'अपना Professional Song बनवाने के लिए जानकारी दें',
      introSub: 'सिर्फ 2 मिनट में basic जानकारी भरें — बाकी काम हमारी Team करेगी।',
      step1Label: 'आपकी जानकारी', step2Label: 'Song की पसंद', step3Label: 'Confirm',
      s1Title: 'आपकी जानकारी', s1Helper: 'बस कुछ basic जानकारी दें ताकि हम आपका Song सही तरीके से तैयार कर सकें।',
      stateLabel: 'अपना राज्य चुनें', statePlaceholder: 'राज्य चुनें', stateSearch: 'राज्य खोजें...',
      stateError: 'कृपया अपना राज्य चुनें।', langLabel: 'भाषा चुनें',
      nameLabel: 'आपका पूरा नाम', namePlaceholder: 'जैसे — महेंद्र सिंह', nameError: 'कृपया अपना नाम दर्ज करें।',
      positionLabel: 'राजनीतिक पद', positionPlaceholder: 'पद चुनें', positionSearch: 'पद खोजें...',
      positionError: 'कृपया अपना पद चुनें।', otherDesignationLabel: 'अपना पद लिखें',
      otherDesignationPlaceholder: 'अपना पद लिखें', otherDesignationError: 'कृपया अपना पद दर्ज करें।',
      gramPanchayatLabel: 'ग्राम पंचायत', gramPanchayatPlaceholder: 'जैसे — ग्राम पंचायत बगरू',
      gramPanchayatError: 'कृपया ग्राम पंचायत का नाम दर्ज करें।',
      partyLabel: 'पार्टी', partyPlaceholder: 'पार्टी चुनें', partySearch: 'पार्टी खोजें...',
      partyError: 'कृपया अपनी पार्टी चुनें।', otherPartyLabel: 'पार्टी का नाम',
      otherPartyPlaceholder: 'अपनी पार्टी का नाम लिखें', otherPartyError: 'कृपया पार्टी का नाम दर्ज करें।',
      whatsappLabel: 'व्हाट्सऐप नंबर', whatsappPlaceholder: '10 अंकों का मोबाइल नंबर',
      whatsappHelper: 'इसी नंबर पर हमारी Team आपसे संपर्क करेगी।',
      whatsappError: 'कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें।',
      areaLabel: 'आपका क्षेत्र', areaPlaceholder: 'जैसे — जयपुर, राजस्थान',
      nextBtn: 'आगे बढ़ें', backBtn: 'वापस',
      s2Title: 'Song की पसंद', s2Helper: 'अपनी पसंद बताएं — बाकी जिम्मेदारी हमारी Team की है।',
      musicStyleLabel: 'अपने गाने का म्यूजिक स्टाइल चुनें', musicStyleError: 'कृपया Music Style चुनें।',
      songFocusLabel: 'गाने का मुख्य फोकस क्या है?', songFocusError: 'कृपया Song का Focus चुनें।',
      songPurposeLabel: 'गाने का उद्देश्य क्या है?', songPurposeError: 'कृपया Song का उद्देश्य चुनें।',
      otherPurposePlaceholder: 'अन्य उद्देश्य लिखें (optional)',
      specialLabel: 'कोई खास संदेश?', specialPlaceholder: 'जैसे — कोई खास नारा, गांव का नाम या आपका संदेश...',
      s3Title: 'Review & Confirm', s3Helper: 'Payment से पहले अपनी जानकारी एक बार जांच लें।',
      reviewInfoTitle: 'आपकी जानकारी', reviewSongTitle: 'Song की पसंद', editBtn: 'बदलें',
      reassureTitle: 'बाकी काम हमारी Team करेगी 🎵', reassureText1: 'आपको Lyrics लिखने या Music की जानकारी देने की जरूरत नहीं है।',
      reassureText2: 'Payment के बाद हमारी Team आपको Call करके जरूरी जानकारी लेगी।',
      priceBadge: 'Special Price', priceTitle: '₹999 में आपका Custom Professional Song',
      feat1: 'आपके नाम के अनुसार', feat2: 'आपकी पहचान के अनुसार', feat3: 'Custom Lyrics',
      feat4: 'Professional Music & Voice', feat5: 'Quality Checked Final Song',
      consent1: 'मैंने दी गई जानकारी को सही माना है और मैं समझता/समझती हूं कि यह एक Custom Song Service है।',
      consent2: 'मैं सहमत हूं कि Payment के बाद मेरी दी गई जानकारी के आधार पर Custom Song Production शुरू किया जा सकता है।',
      consentError: 'आगे बढ़ने के लिए दोनों सहमतियां जरूरी हैं।',
      submitBtn: '₹999 में अपना Song बनवाएं', trustSecure: 'Secure Payment', trustSimple: 'Simple Process',
      trustSupport: 'Personal Team Assistance', stickyCta: 'अभी Order करें',
      ddNoResult: 'कोई परिणाम नहीं मिला',
      stepMobileLabel1: 'आपकी जानकारी', stepMobileLabel2: 'Song की पसंद', stepMobileLabel3: 'Review & Confirm',
      grpSenior: 'वरिष्ठ राजनीतिक नेतृत्व', grpLocal: 'स्थानीय राजनीतिक नेतृत्व', grpOther: 'अन्य',
      loadingText: 'Order तैयार किया जा रहा है...',
      networkError: 'कुछ तकनीकी समस्या आ गई है। कृपया कुछ देर बाद दोबारा प्रयास करें।',
      errName: 'कृपया अपना नाम दर्ज करें।', errPosition: 'कृपया अपनी भूमिका चुनें।',
      errMobile: 'कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें।',
      errGram: 'कृपया ग्राम पंचायत का नाम दर्ज करें।',
      errFocus: 'कृपया Song का Focus चुनें।', errStyle: 'कृपया Song का Style चुनें।',
      errPurpose: 'कृपया Song का उद्देश्य चुनें।', errParty: 'कृपया अपनी पार्टी चुनें।',
      errOtherParty: 'कृपया पार्टी का नाम दर्ज करें।', errOtherDesig: 'कृपया अपना पद दर्ज करें।',
      errState: 'कृपया अपना राज्य चुनें।',
      summaryName: 'नाम', summaryPosition: 'भूमिका', summaryParty: 'पार्टी', summaryState: 'राज्य',
      summaryMobile: 'व्हाट्सऐप', summaryArea: 'क्षेत्र', summaryGram: 'ग्राम पंचायत',
      summaryStyle: 'Music Style', summaryFocus: 'Song Focus', summaryPurpose: 'Song Purpose',
      summaryMessage: 'विशेष संदेश'
    },
    pa: {
      introBadge: '₹999 • ਕਸਟਮ ਗੀਤ • ਨਿੱਜੀ ਟੀਮ ਸਹਾਇਤਾ',
      introTitle: 'ਆਪਣਾ ਪ੍ਰੋਫੈਸ਼ਨਲ ਗੀਤ ਬਣਾਉਣ ਲਈ ਜਾਣਕਾਰੀ ਦਿਓ',
      introSub: 'ਸਿਰਫ਼ 2 ਮਿੰਟਾਂ ਵਿੱਚ ਬੁਨਿਆਦੀ ਜਾਣਕਾਰੀ ਭਰੋ — ਬਾਕੀ ਕੰਮ ਸਾਡੀ ਟੀਮ ਕਰੇਗੀ।',
      step1Label: 'ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ', step2Label: 'ਗੀਤ ਦੀ ਪਸੰਦ', step3Label: 'ਪੁਸ਼ਟੀ',
      s1Title: 'ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ', s1Helper: 'ਕੁਝ ਬੁਨਿਆਦੀ ਜਾਣਕਾਰੀ ਦਿਓ ਤਾਂ ਜੋ ਅਸੀਂ ਤੁਹਾਡਾ ਗੀਤ ਸਹੀ ਤਰੀਕੇ ਨਾਲ ਤਿਆਰ ਕਰ ਸਕੀਏ।',
      stateLabel: 'ਆਪਣਾ ਰਾਜ ਚੁਣੋ', statePlaceholder: 'ਰਾਜ ਚੁਣੋ', stateSearch: 'ਰਾਜ ਖੋਜੋ...',
      stateError: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਰਾਜ ਚੁਣੋ।', langLabel: 'ਭਾਸ਼ਾ ਚੁਣੋ',
      nameLabel: 'ਤੁਹਾਡਾ ਪੂਰਾ ਨਾਮ', namePlaceholder: 'ਜਿਵੇਂ — ਮਹਿੰਦਰ ਸਿੰਘ', nameError: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ ਦਰਜ ਕਰੋ।',
      positionLabel: 'ਰਾਜਨੀਤਿਕ ਅਹੁਦਾ', positionPlaceholder: 'ਅਹੁਦਾ ਚੁਣੋ', positionSearch: 'ਅਹੁਦਾ ਖੋਜੋ...',
      positionError: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਅਹੁਦਾ ਚੁਣੋ।', otherDesignationLabel: 'ਆਪਣਾ ਅਹੁਦਾ ਲਿਖੋ',
      otherDesignationPlaceholder: 'ਆਪਣਾ ਅਹੁਦਾ ਲਿਖੋ', otherDesignationError: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਅਹੁਦਾ ਦਰਜ ਕਰੋ।',
      gramPanchayatLabel: 'ਗ੍ਰਾਮ ਪੰਚਾਇਤ', gramPanchayatPlaceholder: 'ਜਿਵੇਂ — ਗ੍ਰਾਮ ਪੰਚਾਇਤ ਬਗਰੂ',
      gramPanchayatError: 'ਕਿਰਪਾ ਕਰਕੇ ਗ੍ਰਾਮ ਪੰਚਾਇਤ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ।',
      partyLabel: 'ਪਾਰਟੀ', partyPlaceholder: 'ਪਾਰਟੀ ਚੁਣੋ', partySearch: 'ਪਾਰਟੀ ਖੋਜੋ...',
      partyError: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੀ ਪਾਰਟੀ ਚੁਣੋ।', otherPartyLabel: 'ਪਾਰਟੀ ਦਾ ਨਾਮ',
      otherPartyPlaceholder: 'ਆਪਣੀ ਪਾਰਟੀ ਦਾ ਨਾਮ ਲਿਖੋ', otherPartyError: 'ਕਿਰਪਾ ਕਰਕੇ ਪਾਰਟੀ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ।',
      whatsappLabel: 'ਵਟਸਐਪ ਨੰਬਰ', whatsappPlaceholder: '10 ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ',
      whatsappHelper: 'ਇਸੇ ਨੰਬਰ ਤੇ ਸਾਡੀ ਟੀਮ ਤੁਹਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੇਗੀ।',
      whatsappError: 'ਕਿਰਪਾ ਕਰਕੇ 10 ਅੰਕਾਂ ਦਾ ਸਹੀ ਮੋਬਾਈਲ ਨੰਬਰ ਦਰਜ ਕਰੋ।',
      areaLabel: 'ਤੁਹਾਡਾ ਖੇਤਰ', areaPlaceholder: 'ਜਿਵੇਂ — ਜੈਪੁਰ, ਰਾਜਸਥਾਨ',
      nextBtn: 'ਅੱਗੇ ਵਧੋ', backBtn: 'ਵਾਪਸ',
      s2Title: 'ਗੀਤ ਦੀ ਪਸੰਦ', s2Helper: 'ਆਪਣੀ ਪਸੰਦ ਦੱਸੋ — ਬਾਕੀ ਜ਼ਿੰਮੇਵਾਰੀ ਸਾਡੀ ਟੀਮ ਦੀ ਹੈ।',
      musicStyleLabel: 'ਆਪਣੇ ਗੀਤ ਦਾ ਸੰਗੀਤ ਸਟਾਈਲ ਚੁਣੋ', musicStyleError: 'ਕਿਰਪਾ ਕਰਕੇ ਸੰਗੀਤ ਸਟਾਈਲ ਚੁਣੋ।',
      songFocusLabel: 'ਤੁਹਾਡੇ ਗੀਤ ਦਾ ਮੁੱਖ ਫੋਕਸ ਕੀ ਹੈ?', songFocusError: 'ਕਿਰਪਾ ਕਰਕੇ ਗੀਤ ਦਾ ਫੋਕਸ ਚੁਣੋ।',
      songPurposeLabel: 'ਤੁਹਾਡੇ ਗੀਤ ਦਾ ਉਦੇਸ਼ ਕੀ ਹੈ?', songPurposeError: 'ਕਿਰਪਾ ਕਰਕੇ ਗੀਤ ਦਾ ਉਦੇਸ਼ ਚੁਣੋ।',
      otherPurposePlaceholder: 'ਹੋਰ ਉਦੇਸ਼ ਲਿਖੋ (ਵਿਕਲਪਿਕ)',
      specialLabel: 'ਕੋਈ ਖਾਸ ਸੰਦੇਸ਼?', specialPlaceholder: 'ਜਿਵੇਂ — ਕੋਈ ਨਾਹਰਾ, ਪਿੰਡ ਦਾ ਨਾਮ ਜਾਂ ਤੁਹਾਡਾ ਸੰਦੇਸ਼...',
      s3Title: 'ਸਮੀਖਿਆ ਅਤੇ ਪੁਸ਼ਟੀ', s3Helper: 'ਭੁਗਤਾਨ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣੀ ਜਾਣਕਾਰੀ ਇੱਕ ਵਾਰ ਜਾਂਚ ਲਓ।',
      reviewInfoTitle: 'ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ', reviewSongTitle: 'ਗੀਤ ਦੀ ਪਸੰਦ', editBtn: 'ਬਦਲੋ',
      reassureTitle: 'ਬਾਕੀ ਕੰਮ ਸਾਡੀ ਟੀਮ ਕਰੇਗੀ 🎵', reassureText1: 'ਤੁਹਾਨੂੰ ਲਿਰਿਕਸ ਲਿਖਣ ਜਾਂ ਸੰਗੀਤ ਦੀ ਜਾਣਕਾਰੀ ਦੇਣ ਦੀ ਲੋੜ ਨਹੀਂ।',
      reassureText2: 'ਭੁਗਤਾਨ ਤੋਂ ਬਾਅਦ ਸਾਡੀ ਟੀਮ ਤੁਹਾਨੂੰ ਕਾਲ ਕਰਕੇ ਜ਼ਰੂਰੀ ਜਾਣਕਾਰੀ ਲਵੇਗੀ।',
      priceBadge: 'ਖਾਸ ਕੀਮਤ', priceTitle: '₹999 ਵਿੱਚ ਤੁਹਾਡਾ ਕਸਟਮ ਪ੍ਰੋਫੈਸ਼ਨਲ ਗੀਤ',
      feat1: 'ਤੁਹਾਡੇ ਨਾਮ ਅਨੁਸਾਰ', feat2: 'ਤੁਹਾਡੀ ਪਛਾਣ ਅਨੁਸਾਰ', feat3: 'ਕਸਟਮ ਲਿਰਿਕਸ',
      feat4: 'ਪ੍ਰੋਫੈਸ਼ਨਲ ਸੰਗੀਤ ਅਤੇ ਆਵਾਜ਼', feat5: 'ਕੁਆਲਿਟੀ ਚੈੱਕ ਕੀਤਾ ਅੰਤਿਮ ਗੀਤ',
      consent1: 'ਮੈਂ ਦਿੱਤੀ ਗਈ ਜਾਣਕਾਰੀ ਨੂੰ ਸਹੀ ਮੰਨਦਾ/ਮੰਨਦੀ ਹਾਂ ਅਤੇ ਸਮਝਦਾ/ਸਮਝਦੀ ਹਾਂ ਕਿ ਇਹ ਇੱਕ ਕਸਟਮ ਗੀਤ ਸੇਵਾ ਹੈ।',
      consent2: 'ਮੈਂ ਸਹਿਮਤ ਹਾਂ ਕਿ ਭੁਗਤਾਨ ਤੋਂ ਬਾਅਦ ਮੇਰੀ ਜਾਣਕਾਰੀ ਦੇ ਆਧਾਰ ਤੇ ਕਸਟਮ ਗੀਤ ਉਤਪਾਦਨ ਸ਼ੁਰੂ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।',
      consentError: 'ਅੱਗੇ ਵਧਣ ਲਈ ਦੋਵੇਂ ਸਹਿਮਤੀਆਂ ਜ਼ਰੂਰੀ ਹਨ।',
      submitBtn: '₹999 ਵਿੱਚ ਆਪਣਾ ਗੀਤ ਬਣਵਾਓ', trustSecure: 'ਸੁਰੱਖਿਅਤ ਭੁਗਤਾਨ', trustSimple: 'ਸਧਾਰਨ ਪ੍ਰਕਿਰਿਆ',
      trustSupport: 'ਨਿੱਜੀ ਟੀਮ ਸਹਾਇਤਾ', stickyCta: 'ਹੁਣੇ ਆਰਡਰ ਕਰੋ',
      ddNoResult: 'ਕੋਈ ਨਤੀਜਾ ਨਹੀਂ ਮਿਲਿਆ',
      stepMobileLabel1: 'ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ', stepMobileLabel2: 'ਗੀਤ ਦੀ ਪਸੰਦ', stepMobileLabel3: 'ਸਮੀਖਿਆ ਅਤੇ ਪੁਸ਼ਟੀ',
      grpSenior: 'ਵਰਿਸ਼ਠ ਰਾਜਨੀਤਿਕ ਨेत੍ਰਿਤਵ', grpLocal: 'ਸਥਾਨਕ ਰਾਜਨੀਤਿਕ ਨੇਤ੍ਰਿਤਵ', grpOther: 'ਹੋਰ',
      loadingText: 'ਤੁਹਾਡਾ ਆਰਡਰ ਤਿਆਰ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
      networkError: 'ਕੁਝ ਤਕਨੀਕੀ ਸਮੱਸਿਆ ਆ ਗਈ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਕੁਝ ਦੇਰ ਬਾਅਦ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      errName: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ ਦਰਜ ਕਰੋ।', errPosition: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਅਹੁਦਾ ਚੁਣੋ।',
      errMobile: 'ਕਿਰਪਾ ਕਰਕੇ 10 ਅੰਕਾਂ ਦਾ ਸਹੀ ਮੋਬਾਈਲ ਨੰਬਰ ਦਰਜ ਕਰੋ।',
      errGram: 'ਕਿਰਪਾ ਕਰਕੇ ਗ੍ਰਾਮ ਪੰਚਾਇਤ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ।',
      errFocus: 'ਕਿਰਪਾ ਕਰਕੇ ਗੀਤ ਦਾ ਫੋਕਸ ਚੁਣੋ।', errStyle: 'ਕਿਰਪਾ ਕਰਕੇ ਸੰਗੀਤ ਸਟਾਈਲ ਚੁਣੋ।',
      errPurpose: 'ਕਿਰਪਾ ਕਰਕੇ ਗੀਤ ਦਾ ਉਦੇਸ਼ ਚੁਣੋ।', errParty: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੀ ਪਾਰਟੀ ਚੁਣੋ।',
      errOtherParty: 'ਕਿਰਪਾ ਕਰਕੇ ਪਾਰਟੀ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ।', errOtherDesig: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਅਹੁਦਾ ਦਰਜ ਕਰੋ।',
      errState: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਰਾਜ ਚੁਣੋ।',
      summaryName: 'ਨਾਮ', summaryPosition: 'ਅਹੁਦਾ', summaryParty: 'ਪਾਰਟੀ', summaryState: 'ਰਾਜ',
      summaryMobile: 'ਵਟਸਐਪ', summaryArea: 'ਖੇਤਰ', summaryGram: 'ਗ੍ਰਾਮ ਪੰਚਾਇਤ',
      summaryStyle: 'ਸੰਗੀਤ ਸਟਾਈਲ', summaryFocus: 'ਗੀਤ ਫੋਕਸ', summaryPurpose: 'ਗੀਤ ਦਾ ਉਦੇਸ਼',
      summaryMessage: 'ਖਾਸ ਸੰਦੇਸ਼'
    },
    bho: {
      introBadge: '₹999 • कस्टम गाना • पर्सनल टीम सहायता',
      introTitle: 'अपना प्रोफेशनल गाना बनवावे खातिर जानकारी दीं',
      introSub: 'बस 2 मिनट में बेसिक जानकारी भरीं — बाकी काम हमनी के टीम करी।',
      step1Label: 'रउआ के जानकारी', step2Label: 'गाना के पसंद', step3Label: 'कन्फर्म',
      s1Title: 'रउआ के जानकारी', s1Helper: 'बस कुछ बेसिक जानकारी दीं ताकि हमनी के टीम रउआ के गाना सही तरीका से तैयार कर सके।',
      stateLabel: 'अपना राज्य चुनीं', statePlaceholder: 'राज्य चुनीं', stateSearch: 'राज्य खोजीं...',
      stateError: 'कृपया अपना राज्य चुनीं।', langLabel: 'भाषा चुनीं',
      nameLabel: 'रउआ के पूरा नाम', namePlaceholder: 'जइसे — महेंद्र सिंह', nameError: 'कृपया अपना नाम दर्ज करीं।',
      positionLabel: 'राजनीतिक पद', positionPlaceholder: 'पद चुनीं', positionSearch: 'पद खोजीं...',
      positionError: 'कृपया अपना पद चुनीं।', otherDesignationLabel: 'अपना पद लिखीं',
      otherDesignationPlaceholder: 'अपना पद लिखीं', otherDesignationError: 'कृपया अपना पद दर्ज करीं।',
      gramPanchayatLabel: 'ग्राम पंचायत', gramPanchayatPlaceholder: 'जइसे — ग्राम पंचायत बगरू',
      gramPanchayatError: 'कृपया ग्राम पंचायत के नाम दर्ज करीं।',
      partyLabel: 'पार्टी', partyPlaceholder: 'पार्टी चुनीं', partySearch: 'पार्टी खोजीं...',
      partyError: 'कृपया अपनी पार्टी चुनीं।', otherPartyLabel: 'पार्टी के नाम',
      otherPartyPlaceholder: 'अपनी पार्टी के नाम लिखीं', otherPartyError: 'कृपया पार्टी के नाम दर्ज करीं।',
      whatsappLabel: 'व्हाट्सऐप नंबर', whatsappPlaceholder: '10 अंक के मोबाइल नंबर',
      whatsappHelper: 'एही नंबर पर हमनी के टीम रउआ से संपर्क करी।',
      whatsappError: 'कृपया 10 अंक के सही मोबाइल नंबर दर्ज करीं।',
      areaLabel: 'रउआ के क्षेत्र', areaPlaceholder: 'जइसे — जयपुर, राजस्थान',
      nextBtn: 'आगे बढ़ीं', backBtn: 'वापस',
      s2Title: 'गाना के पसंद', s2Helper: 'अपनी पसंद बताईं — बाकी जिम्मेदारी हमनी के टीम के ह।',
      musicStyleLabel: 'अपने गाना के म्यूजिक स्टाइल चुनीं', musicStyleError: 'कृपया Music Style चुनीं।',
      songFocusLabel: 'गाना के मुख्य फोकस का बा?', songFocusError: 'कृपया गाना के Focus चुनीं।',
      songPurposeLabel: 'गाना के उद्देश्य का बा?', songPurposeError: 'कृपया गाना के उद्देश्य चुनीं।',
      otherPurposePlaceholder: 'अन्य उद्देश्य लिखीं (ऑप्शनल)',
      specialLabel: 'कोई खास संदेश?', specialPlaceholder: 'जइसे — कोई नारा, गांव के नाम भा रउआ के संदेश...',
      s3Title: 'समीक्षा आ पुष्टि', s3Helper: 'पेमेंट से पहिले अपनी जानकारी एक बार जांच लीं।',
      reviewInfoTitle: 'रउआ के जानकारी', reviewSongTitle: 'गाना के पसंद', editBtn: 'बदलीं',
      reassureTitle: 'बाकी काम हमनी के टीम करी 🎵', reassureText1: 'रउआ के लिरिक्स लिखे भा म्यूजिक के जानकारी देवे के जरूरत नइखे।',
      reassureText2: 'पेमेंट के बाद हमनी के टीम रउआ के कॉल करी।',
      priceBadge: 'खास कीमत', priceTitle: '₹999 में रउआ के कस्टम प्रोफेशनल गाना',
      feat1: 'रउआ के नाम के अनुसार', feat2: 'रउआ के पहचान के अनुसार', feat3: 'कस्टम लिरिक्स',
      feat4: 'प्रोफेशनल म्यूजिक आ वॉइस', feat5: 'क्वालिटी चेक कइल फाइनल गाना',
      consent1: 'मैंने दिहल गइल जानकारी के सही मानल हउं आ समझत हउं कि ई एगो कस्टम गाना सर्विस ह।',
      consent2: 'मैं सहमत हउं कि पेमेंट के बाद मेरी जानकारी के आधार पर कस्टम गाना प्रोडक्शन शुरू कइल जा सके।',
      consentError: 'आगे बढ़े खातिर दुनू सहमति जरूरी बा।',
      submitBtn: '₹999 में अपना गाना बनवाईं', trustSecure: 'सुरक्षित पेमेंट', trustSimple: 'सरल प्रक्रिया',
      trustSupport: 'पर्सनल टीम सहायता', stickyCta: 'अभी ऑर्डर करीं',
      ddNoResult: 'कोनो परिणाम नइखे मिलल',
      stepMobileLabel1: 'रउआ के जानकारी', stepMobileLabel2: 'गाना के पसंद', stepMobileLabel3: 'समीक्षा आ पुष्टि',
      grpSenior: 'वरिष्ठ राजनीतिक नेतृत्व', grpLocal: 'स्थानीय राजनीतिक नेतृत्व', grpOther: 'अन्य',
      loadingText: 'रउआ के ऑर्डर तैयार कइल जा रहल बा...',
      networkError: 'कुछ तकनीकी समस्या आ गइल बा। कृपया कुछ देर बाद दोबारा कोशिश करीं।',
      errName: 'कृपया अपना नाम दर्ज करीं।', errPosition: 'कृपया अपना पद चुनीं।',
      errMobile: 'कृपया 10 अंक के सही मोबाइल नंबर दर्ज करीं।',
      errGram: 'कृपया ग्राम पंचायत के नाम दर्ज करीं।',
      errFocus: 'कृपया गाना के फोकस चुनीं।', errStyle: 'कृपया म्यूजिक स्टाइल चुनीं।',
      errPurpose: 'कृपया गाना के उद्देश्य चुनीं।', errParty: 'कृपया अपनी पार्टी चुनीं।',
      errOtherParty: 'कृपया पार्टी के नाम दर्ज करीं।', errOtherDesig: 'कृपया अपना पद दर्ज करीं।',
      errState: 'कृपया अपना राज्य चुनीं।',
      summaryName: 'नाम', summaryPosition: 'पद', summaryParty: 'पार्टी', summaryState: 'राज्य',
      summaryMobile: 'व्हाट्सऐप', summaryArea: 'क्षेत्र', summaryGram: 'ग्राम पंचायत',
      summaryStyle: 'म्यूजिक स्टाइल', summaryFocus: 'गाना फोकस', summaryPurpose: 'गाना उद्देश्य',
      summaryMessage: 'खास संदेश'
    },
    raj: {
      introBadge: '₹999 • कस्टम गीतो • पर्सनल टीम सहायता',
      introTitle: 'थारो प्रोफेशनल गीतो बणावण खातर जाणकारी द्यो',
      introSub: 'बस 2 मिनट म्ह बेसिक जाणकारी भरो — बाकी काम म्हारी टीम करसी।',
      step1Label: 'थारी जाणकारी', step2Label: 'गीतो री पसंद', step3Label: 'कन्फर्म',
      s1Title: 'थारी जाणकारी', s1Helper: 'बस कुछ बेसिक जाणकारी द्यो ताकि म्हारी टीम थारो गीतो सही तरीके सैं तैयार कर सके।',
      stateLabel: 'थारो राज्य चुणो', statePlaceholder: 'राज्य चुणो', stateSearch: 'राज्य खोजो...',
      stateError: 'कृपया थारो राज्य चुणो।', langLabel: 'भाषा चुणो',
      nameLabel: 'थारो पूरो नाम', namePlaceholder: 'जियां — महेंद्र सिंह', nameError: 'कृपया थारो नाम दर्ज करो।',
      positionLabel: 'राजनीतिक पद', positionPlaceholder: 'पद चुणो', positionSearch: 'पद खोजो...',
      positionError: 'कृपया थारो पद चुणो।', otherDesignationLabel: 'थारो पद लिखो',
      otherDesignationPlaceholder: 'थारो पद लिखो', otherDesignationError: 'कृपया थारो पद दर्ज करो।',
      gramPanchayatLabel: 'ग्राम पंचायत', gramPanchayatPlaceholder: 'जियां — ग्राम पंचायत बगरू',
      gramPanchayatError: 'कृपया ग्राम पंचायत रो नाम दर्ज करो।',
      partyLabel: 'पार्टी', partyPlaceholder: 'पार्टी चुणो', partySearch: 'पार्टी खोजो...',
      partyError: 'कृपया थारी पार्टी चुणो।', otherPartyLabel: 'पार्टी रो नाम',
      otherPartyPlaceholder: 'थारी पार्टी रो नाम लिखो', otherPartyError: 'कृपया पार्टी रो नाम दर्ज करो।',
      whatsappLabel: 'व्हाट्सऐप नंबर', whatsappPlaceholder: '10 अंकां रो मोबाइल नंबर',
      whatsappHelper: 'इणै नंबर पर म्हारी टीम थां सैं संपर्क करसी।',
      whatsappError: 'कृपया 10 अंकां रो सही मोबाइल नंबर दर्ज करो।',
      areaLabel: 'थारो क्षेत्र', areaPlaceholder: 'जियां — जयपुर, राजस्थान',
      nextBtn: 'आगे बढ़ो', backBtn: 'वापस',
      s2Title: 'गीतो री पसंद', s2Helper: 'थारी पसंद बतावो — बाकी जिम्मेदारी म्हारी टीम री है।',
      musicStyleLabel: 'थारे गीतो रो म्यूजिक स्टाइल चुणो', musicStyleError: 'कृपया Music Style चुणो।',
      songFocusLabel: 'गीतो रो मुख्य फोकस काई है?', songFocusError: 'कृपया गीतो रो Focus चुणो।',
      songPurposeLabel: 'गीतो रो उद्देश्य काई है?', songPurposeError: 'कृपया गीतो रो उद्देश्य चुणो।',
      otherPurposePlaceholder: 'अन्य उद्देश्य लिखो (ऑप्शनल)',
      specialLabel: 'कोई खास संदेश?', specialPlaceholder: 'जियां — कोई नारो, गांव रो नाम या थारो संदेश...',
      s3Title: 'समीक्षा अर पुष्टि', s3Helper: 'पेमेंट सैं पैली थारी जाणकारी एक बार जांच लो।',
      reviewInfoTitle: 'थारी जाणकारी', reviewSongTitle: 'गीतो री पसंद', editBtn: 'बदलो',
      reassureTitle: 'बाकी काम म्हारी टीम करसी 🎵', reassureText1: 'थां लिरिक्स लिखण या म्यूजिक री जाणकारी देण री जरूरत कोनी।',
      reassureText2: 'पेमेंट रै बाद म्हारी टीम थां कॉल करसी।',
      priceBadge: 'खास कीमत', priceTitle: '₹999 म्ह थारो कस्टम प्रोफेशनल गीतो',
      feat1: 'थारे नाम रे अनुसार', feat2: 'थारी पहचाण रे अनुसार', feat3: 'कस्टम लिरिक्स',
      feat4: 'प्रोफेशनल म्यूजिक अर वॉइस', feat5: 'क्वालिटी चेक कियो फाइनल गीतो',
      consent1: 'मैंने दी गई जाणकारी नै सही मान्यो है अर समझूं कि यो एक कस्टम गीतो सर्विस है।',
      consent2: 'मैं सहमत हूं कि पेमेंट रै बाद म्हारी जाणकारी रे आधार पर कस्टम गीतो प्रोडक्शन शुरू करियो जा सके।',
      consentError: 'आगे बढ़ण खातर दोनूं सहमति जरूरी है।',
      submitBtn: '₹999 म्ह थारो गीतो बणवाओ', trustSecure: 'सुरक्षित पेमेंट', trustSimple: 'सरल प्रक्रिया',
      trustSupport: 'पर्सनल टीम सहायता', stickyCta: 'अबै ऑर्डर करो',
      ddNoResult: 'कोई परिणाम कोनी मिल्यो',
      stepMobileLabel1: 'थारी जाणकारी', stepMobileLabel2: 'गीतो री पसंद', stepMobileLabel3: 'समीक्षा अर पुष्टि',
      grpSenior: 'वरिष्ठ राजनीतिक नेतृत्व', grpLocal: 'स्थानीय राजनीतिक नेतृत्व', grpOther: 'अन्य',
      loadingText: 'थारो ऑर्डर तैयार करियो जा रह्यो है...',
      networkError: 'कुछ तकनीकी समस्या आ गई है। कृपया कुछ देर बाद दोबारा कोशिश करो।',
      errName: 'कृपया थारो नाम दर्ज करो।', errPosition: 'कृपया थारो पद चुणो।',
      errMobile: 'कृपया 10 अंकां रो सही मोबाइल नंबर दर्ज करो।',
      errGram: 'कृपया ग्राम पंचायत रो नाम दर्ज करो।',
      errFocus: 'कृपया गीतो रो फोकस चुणो।', errStyle: 'कृपया म्यूजिक स्टाइल चुणो।',
      errPurpose: 'कृपया गीतो रो उद्देश्य चुणो।', errParty: 'कृपया थारी पार्टी चुणो।',
      errOtherParty: 'कृपया पार्टी रो नाम दर्ज करो।', errOtherDesig: 'कृपया थारो पद दर्ज करो।',
      errState: 'कृपया थारो राज्य चुणो।',
      summaryName: 'नाम', summaryPosition: 'पद', summaryParty: 'पार्टी', summaryState: 'राज्य',
      summaryMobile: 'व्हाट्सऐप', summaryArea: 'क्षेत्र', summaryGram: 'ग्राम पंचायत',
      summaryStyle: 'म्यूजिक स्टाइल', summaryFocus: 'गीतो फोकस', summaryPurpose: 'गीतो उद्देश्य',
      summaryMessage: 'खास संदेश'
    },
    gu: {
      introBadge: '₹999 • કસ્ટમ ગીત • પર્સનલ ટીમ સહાય',
      introTitle: 'તમારું પ્રોફેશનલ ગીત બનાવવા માટે માહિતી આપો',
      introSub: 'ફક્ત 2 મિનિટમાં બેઝિક માહિતી ભરો — બાકીનું કામ અમારી ટીમ કરશે.',
      step1Label: 'તમારી માહિતી', step2Label: 'ગીતની પસંદગી', step3Label: 'કન્ફર્મ',
      s1Title: 'તમારી માહિતી', s1Helper: 'થોડી બેઝિક માહિતી આપો જેથી અમે તમારું ગીત યોગ્ય રીતે તૈયાર કરી શકીએ.',
      stateLabel: 'તમારું રાજ્ય પસંદ કરો', statePlaceholder: 'રાજ્ય પસંદ કરો', stateSearch: 'રાજ્ય શોધો...',
      stateError: 'કૃપા કરીને તમારું રાજ્ય પસંદ કરો.', langLabel: 'ભાષા પસંદ કરો',
      nameLabel: 'તમારું પૂરું નામ', namePlaceholder: 'દા.ત. — મહેન્દ્ર સિંહ', nameError: 'કૃપા કરીને તમારું નામ દાખલ કરો.',
      positionLabel: 'રાજકીય હોદ્દો', positionPlaceholder: 'હોદ્દો પસંદ કરો', positionSearch: 'હોદ્દો શોધો...',
      positionError: 'કૃપા કરીને તમારો હોદ્દો પસંદ કરો.', otherDesignationLabel: 'તમારો હોદ્દો લખો',
      otherDesignationPlaceholder: 'તમારો હોદ્દો લખો', otherDesignationError: 'કૃપા કરીને તમારો હોદ્દો દાખલ કરો.',
      gramPanchayatLabel: 'ગ્રામ પંચાયત', gramPanchayatPlaceholder: 'દા.ત. — ગ્રામ પંચાયત બગરૂ',
      gramPanchayatError: 'કૃપા કરીને ગ્રામ પંચાયતનું નામ દાખલ કરો.',
      partyLabel: 'પાર્ટી', partyPlaceholder: 'પાર્ટી પસંદ કરો', partySearch: 'પાર્ટી શોધો...',
      partyError: 'કૃપા કરીને તમારી પાર્ટી પસંદ કરો.', otherPartyLabel: 'પાર્ટીનું નામ',
      otherPartyPlaceholder: 'તમારી પાર્ટીનું નામ લખો', otherPartyError: 'કૃપા કરીને પાર્ટીનું નામ દાખલ કરો.',
      whatsappLabel: 'વોટ્સએપ નંબર', whatsappPlaceholder: '10 અંકનો મોબાઇલ નંબર',
      whatsappHelper: 'આ નંબર પર અમારી ટીમ તમારો સંપર્ક કરશે.',
      whatsappError: 'કૃપા કરીને 10 અંકનો સાચો મોબાઇલ નંબર દાખલ કરો.',
      areaLabel: 'તમારો વિસ્તાર', areaPlaceholder: 'દા.ત. — જયપુર, રાજસ્થાન',
      nextBtn: 'આગળ વધો', backBtn: 'પાછળ',
      s2Title: 'ગીતની પસંદગી', s2Helper: 'તમારી પસંદગી જણાવો — બાકીની જવાબદારી અમારી ટીમની છે.',
      musicStyleLabel: 'તમારા ગીતની મ્યુઝિક સ્ટાઇલ પસંદ કરો', musicStyleError: 'કૃપા કરીને મ્યુઝિક સ્ટાઇલ પસંદ કરો.',
      songFocusLabel: 'તમારા ગીતનું મુખ્ય ફોકસ શું છે?', songFocusError: 'કૃપા કરીને ગીતનું ફોકસ પસંદ કરો.',
      songPurposeLabel: 'તમારા ગીતનો હેતુ શું છે?', songPurposeError: 'કૃપા કરીને ગીતનો હેતુ પસંદ કરો.',
      otherPurposePlaceholder: 'અન્ય હેતુ લખો (વૈકલ્પિક)',
      specialLabel: 'કોઈ ખાસ સંદેશ?', specialPlaceholder: 'દા.ત. — કોઈ સૂત્ર, ગામનું નામ અથવા તમારો સંદેશ...',
      s3Title: 'સમીક્ષા અને પુષ્ટિ', s3Helper: 'ચુકવણી પહેલાં તમારી માહિતી એક વાર ચકાસો.',
      reviewInfoTitle: 'તમારી માહિતી', reviewSongTitle: 'ગીતની પસંદગી', editBtn: 'બદલો',
      reassureTitle: 'બાકીનું કામ અમારી ટીમ કરશે 🎵', reassureText1: 'તમારે લિરિક્સ લખવાની કે મ્યુઝિકની માહિતી આપવાની જરૂર નથી.',
      reassureText2: 'ચુકવણી પછી અમારી ટીમ તમને કૉલ કરશે.',
      priceBadge: 'ખાસ ભાવ', priceTitle: '₹999 માં તમારું કસ્ટમ પ્રોફેશનલ ગીત',
      feat1: 'તમારા નામ અનુસાર', feat2: 'તમારી ઓળખ અનુસાર', feat3: 'કસ્ટમ લિરિક્સ',
      feat4: 'પ્રોફેશનલ મ્યુઝિક અને વોઇસ', feat5: 'ક્વોલિટી ચેક કરેલું ફાઇનલ ગીત',
      consent1: 'મેં આપેલી માહિતી સાચી માની છે અને સમજું છું કે આ એક કસ્ટમ ગીત સેવા છે.',
      consent2: 'હું સહમત છું કે ચુકવણી પછી મારી માહિતીના આધારે કસ્ટમ ગીત પ્રોડક્શન શરૂ કરી શકાય છે.',
      consentError: 'આગળ વધવા માટે બંને સંમતિઓ જરૂરી છે.',
      submitBtn: '₹999 માં તમારું ગીત બનાવો', trustSecure: 'સુરક્ષિત ચુકવણી', trustSimple: 'સરળ પ્રક્રિયા',
      trustSupport: 'પર્સનલ ટીમ સહાય', stickyCta: 'હવે ઓર્ડર કરો',
      ddNoResult: 'કોઈ પરિણામ મળ્યું નથી',
      stepMobileLabel1: 'તમારી માહિતી', stepMobileLabel2: 'ગીતની પસંદગી', stepMobileLabel3: 'સમીક્ષા અને પુષ્ટિ',
      grpSenior: 'વરિષ્ઠ રાજકીય નેતૃત્વ', grpLocal: 'સ્થાનિક રાજકીય નેતૃત્વ', grpOther: 'અન્ય',
      loadingText: 'તમારો ઓર્ડર તૈયાર થઈ રહ્યો છે...',
      networkError: 'કંઈક તકનીકી સમસ્યા આવી છે. કૃપા કરીને થોડી વાર પછી ફરી પ્રયાસ કરો.',
      errName: 'કૃપા કરીને તમારું નામ દાખલ કરો.', errPosition: 'કૃપા કરીને તમારો હોદ્દો પસંદ કરો.',
      errMobile: 'કૃપા કરીને 10 અંકનો સાચો મોબાઇલ નંબર દાખલ કરો.',
      errGram: 'કૃપા કરીને ગ્રામ પંચાયતનું નામ દાખલ કરો.',
      errFocus: 'કૃપા કરીને ગીતનું ફોકસ પસંદ કરો.', errStyle: 'કૃપા કરીને મ્યુઝિક સ્ટાઇલ પસંદ કરો.',
      errPurpose: 'કૃપા કરીને ગીતનો હેતુ પસંદ કરો.', errParty: 'કૃપા કરીને તમારી પાર્ટી પસંદ કરો.',
      errOtherParty: 'કૃપા કરીને પાર્ટીનું નામ દાખલ કરો.', errOtherDesig: 'કૃપા કરીને તમારો હોદ્દો દાખલ કરો.',
      errState: 'કૃપા કરીને તમારું રાજ્ય પસંદ કરો.',
      summaryName: 'નામ', summaryPosition: 'હોદ્દો', summaryParty: 'પાર્ટી', summaryState: 'રાજ્ય',
      summaryMobile: 'વોટ્સએપ', summaryArea: 'વિસ્તાર', summaryGram: 'ગ્રામ પંચાયત',
      summaryStyle: 'મ્યુઝિક સ્ટાઇલ', summaryFocus: 'ગીત ફોકસ', summaryPurpose: 'ગીત હેતુ',
      summaryMessage: 'ખાસ સંદેશ'
    },
    har: {
      introBadge: '₹999 • कस्टम गाना • पर्सनल टीम सहायता',
      introTitle: 'अपणा प्रोफेशनल गाना बणावण खातिर जाणकारी द्यो',
      introSub: 'बस 2 मिनट में बेसिक जाणकारी भरो — बाकी काम म्हारी टीम करगी।',
      step1Label: 'थारी जाणकारी', step2Label: 'गाने की पसंद', step3Label: 'कन्फर्म',
      s1Title: 'थारी जाणकारी', s1Helper: 'बस कुछ बेसिक जाणकारी द्यो ताकि म्हारी टीम थारा गाना सही तरीके तै तैयार कर सके।',
      stateLabel: 'थारा राज्य चुणो', statePlaceholder: 'राज्य चुणो', stateSearch: 'राज्य खोजो...',
      stateError: 'कृपया थारा राज्य चुणो।', langLabel: 'भाषा चुणो',
      nameLabel: 'थारा पूरा नाम', namePlaceholder: 'जियां — महेंद्र सिंह', nameError: 'कृपया थारा नाम दर्ज करो।',
      positionLabel: 'राजनीतिक पद', positionPlaceholder: 'पद चुणो', positionSearch: 'पद खोजो...',
      positionError: 'कृपया थारा पद चुणो।', otherDesignationLabel: 'थारा पद लिखो',
      otherDesignationPlaceholder: 'थारा पद लिखो', otherDesignationError: 'कृपया थारा पद दर्ज करो।',
      gramPanchayatLabel: 'ग्राम पंचायत', gramPanchayatPlaceholder: 'जियां — ग्राम पंचायत बगरू',
      gramPanchayatError: 'कृपया ग्राम पंचायत का नाम दर्ज करो।',
      partyLabel: 'पार्टी', partyPlaceholder: 'पार्टी चुणो', partySearch: 'पार्टी खोजो...',
      partyError: 'कृपया थारी पार्टी चुणो।', otherPartyLabel: 'पार्टी का नाम',
      otherPartyPlaceholder: 'थारी पार्टी का नाम लिखो', otherPartyError: 'कृपया पार्टी का नाम दर्ज करो।',
      whatsappLabel: 'व्हाट्सऐप नंबर', whatsappPlaceholder: '10 अंकां का मोबाइल नंबर',
      whatsappHelper: 'इसी नंबर पर म्हारी टीम थां तै संपर्क करगी।',
      whatsappError: 'कृपया 10 अंकां का सही मोबाइल नंबर दर्ज करो।',
      areaLabel: 'थारा क्षेत्र', areaPlaceholder: 'जियां — जयपुर, राजस्थान',
      nextBtn: 'आगे बढ़ो', backBtn: 'वापस',
      s2Title: 'गाने की पसंद', s2Helper: 'थारी पसंद बताओ — बाकी जिम्मेदारी म्हारी टीम की है।',
      musicStyleLabel: 'थारे गाने का म्यूजिक स्टाइल चुणो', musicStyleError: 'कृपया Music Style चुणो।',
      songFocusLabel: 'गाने का मुख्य फोकस क्या है?', songFocusError: 'कृपया गाने का Focus चुणो।',
      songPurposeLabel: 'गाने का उद्देश्य क्या है?', songPurposeError: 'कृपया गाने का उद्देश्य चुणो।',
      otherPurposePlaceholder: 'अन्य उद्देश्य लिखो (ऑप्शनल)',
      specialLabel: 'कोई खास संदेश?', specialPlaceholder: 'जियां — कोई नारा, गांव का नाम या थारा संदेश...',
      s3Title: 'समीक्षा अर पुष्टि', s3Helper: 'पेमेंट तै पैली थारी जाणकारी एक बार जांच लो।',
      reviewInfoTitle: 'थारी जाणकारी', reviewSongTitle: 'गाने की पसंद', editBtn: 'बदलो',
      reassureTitle: 'बाकी काम म्हारी टीम करगी 🎵', reassureText1: 'थां लिरिक्स लिखण या म्यूजिक की जाणकारी देण की जरूरत कोनी।',
      reassureText2: 'पेमेंट के बाद म्हारी टीम थां कॉल करगी।',
      priceBadge: 'खास कीमत', priceTitle: '₹999 में थारा कस्टम प्रोफेशनल गाना',
      feat1: 'थारे नाम के अनुसार', feat2: 'थारी पहचाण के अनुसार', feat3: 'कस्टम लिरिक्स',
      feat4: 'प्रोफेशनल म्यूजिक अर वॉइस', feat5: 'क्वालिटी चेक किया फाइनल गाना',
      consent1: 'मैंने दी गई जाणकारी नै सही मान्या है अर समझूं कि यो एक कस्टम गाना सर्विस है।',
      consent2: 'मैं सहमत हूं कि पेमेंट के बाद म्हारी जाणकारी के आधार पर कस्टम गाना प्रोडक्शन शुरू करया जा सके।',
      consentError: 'आगे बढ़ण खातिर दोनूं सहमति जरूरी है।',
      submitBtn: '₹999 में थारा गाना बणवाओ', trustSecure: 'सुरक्षित पेमेंट', trustSimple: 'सरल प्रक्रिया',
      trustSupport: 'पर्सनल टीम सहायता', stickyCta: 'अबै ऑर्डर करो',
      ddNoResult: 'कोई परिणाम कोनी मिल्या',
      stepMobileLabel1: 'थारी जाणकारी', stepMobileLabel2: 'गाने की पसंद', stepMobileLabel3: 'समीक्षा अर पुष्टि',
      grpSenior: 'वरिष्ठ राजनीतिक नेतृत्व', grpLocal: 'स्थानीय राजनीतिक नेतृत्व', grpOther: 'अन्य',
      loadingText: 'थारा ऑर्डर तैयार करया जा रह्या है...',
      networkError: 'कुछ तकनीकी समस्या आ गई है। कृपया कुछ देर बाद दोबारा कोशिश करो।',
      errName: 'कृपया थारा नाम दर्ज करो।', errPosition: 'कृपया थारा पद चुणो।',
      errMobile: 'कृपया 10 अंकां का सही मोबाइल नंबर दर्ज करो।',
      errGram: 'कृपया ग्राम पंचायत का नाम दर्ज करो।',
      errFocus: 'कृपया गाने का फोकस चुणो।', errStyle: 'कृपया म्यूजिक स्टाइल चुणो।',
      errPurpose: 'कृपया गाने का उद्देश्य चुणो।', errParty: 'कृपया थारी पार्टी चुणो।',
      errOtherParty: 'कृपया पार्टी का नाम दर्ज करो।', errOtherDesig: 'कृपया थारा पद दर्ज करो।',
      errState: 'कृपया थारा राज्य चुणो।',
      summaryName: 'नाम', summaryPosition: 'पद', summaryParty: 'पार्टी', summaryState: 'राज्य',
      summaryMobile: 'व्हाट्सऐप', summaryArea: 'क्षेत्र', summaryGram: 'ग्राम पंचायत',
      summaryStyle: 'म्यूजिक स्टाइल', summaryFocus: 'गाना फोकस', summaryPurpose: 'गाना उद्देश्य',
      summaryMessage: 'खास संदेश'
    },
    mr: {
      introBadge: '₹999 • कस्टम गाणं • वैयक्तिक टीम सहाय्य',
      introTitle: 'तुमचं प्रोफेशनल गाणं तयार करण्यासाठी माहिती द्या',
      introSub: 'फक्त 2 मिनिटांत बेसिक माहिती भरा — बाकी काम आमची टीम करेल.',
      step1Label: 'तुमची माहिती', step2Label: 'गाण्याची आवड', step3Label: 'कन्फर्म',
      s1Title: 'तुमची माहिती', s1Helper: 'थोडी बेसिक माहिती द्या जेणेकरून आम्ही तुमचं गाणं योग्यरित्या तयार करू शकू.',
      stateLabel: 'तुमचं राज्य निवडा', statePlaceholder: 'राज्य निवडा', stateSearch: 'राज्य शोधा...',
      stateError: 'कृपया तुमचं राज्य निवडा.', langLabel: 'भाषा निवडा',
      nameLabel: 'तुमचं पूर्ण नाव', namePlaceholder: 'उदा. — महेंद्र सिंह', nameError: 'कृपया तुमचं नाव टाका.',
      positionLabel: 'राजकीय पद', positionPlaceholder: 'पद निवडा', positionSearch: 'पद शोधा...',
      positionError: 'कृपया तुमचं पद निवडा.', otherDesignationLabel: 'तुमचं पद लिहा',
      otherDesignationPlaceholder: 'तुमचं पद लिहा', otherDesignationError: 'कृपया तुमचं पद टाका.',
      gramPanchayatLabel: 'ग्राम पंचायत', gramPanchayatPlaceholder: 'उदा. — ग्राम पंचायत बगरू',
      gramPanchayatError: 'कृपया ग्राम पंचायतचं नाव टाका.',
      partyLabel: 'पक्ष', partyPlaceholder: 'पक्ष निवडा', partySearch: 'पक्ष शोधा...',
      partyError: 'कृपया तुमचा पक्ष निवडा.', otherPartyLabel: 'पक्षाचं नाव',
      otherPartyPlaceholder: 'तुमच्या पक्षाचं नाव लिहा', otherPartyError: 'कृपया पक्षाचं नाव टाका.',
      whatsappLabel: 'व्हॉट्सॲप नंबर', whatsappPlaceholder: '10 अंकी मोबाइल नंबर',
      whatsappHelper: 'या नंबरवर आमची टीम तुमच्याशी संपर्क करेल.',
      whatsappError: 'कृपया 10 अंकी योग्य मोबाइल नंबर टाका.',
      areaLabel: 'तुमचा परिसर', areaPlaceholder: 'उदा. — जयपूर, राजस्थान',
      nextBtn: 'पुढे जा', backBtn: 'मागे',
      s2Title: 'गाण्याची आवड', s2Helper: 'तुमची आवड सांगा — बाकी जबाबदारी आमच्या टीमची आहे.',
      musicStyleLabel: 'तुमच्या गाण्याची म्युझिक स्टाइल निवडा', musicStyleError: 'कृपया म्युझिक स्टाइल निवडा.',
      songFocusLabel: 'तुमच्या गाण्याचा मुख्य फोकस काय आहे?', songFocusError: 'कृपया गाण्याचा फोकस निवडा.',
      songPurposeLabel: 'तुमच्या गाण्याचा उद्देश काय आहे?', songPurposeError: 'कृपया गाण्याचा उद्देश निवडा.',
      otherPurposePlaceholder: 'इतर उद्देश लिहा (ऐच्छिक)',
      specialLabel: 'काही खास संदेश?', specialPlaceholder: 'उदा. — एखादी घोषणा, गावाचं नाव किंवा तुमचा संदेश...',
      s3Title: 'पुनरावलोकन आणि पुष्टी', s3Helper: 'पेमेंटपूर्वी तुमची माहिती एकदा तपासा.',
      reviewInfoTitle: 'तुमची माहिती', reviewSongTitle: 'गाण्याची आवड', editBtn: 'बदला',
      reassureTitle: 'बाकी काम आमची टीम करेल 🎵', reassureText1: 'तुम्हाला लिरिक्स लिहिण्याची किंवा म्युझिकची माहिती देण्याची गरज नाही.',
      reassureText2: 'पेमेंटनंतर आमची टीम तुम्हाला कॉल करेल.',
      priceBadge: 'खास किंमत', priceTitle: '₹999 मध्ये तुमचं कस्टम प्रोफेशनल गाणं',
      feat1: 'तुमच्या नावानुसार', feat2: 'तुमच्या ओळखीनुसार', feat3: 'कस्टम लिरिक्स',
      feat4: 'प्रोफेशनल म्युझिक आणि व्हॉइस', feat5: 'क्वालिटी चेक केलेलं फायनल गाणं',
      consent1: 'मी दिलेली माहिती बरोबर मानली आहे आणि समजतो/समजते की ही एक कस्टम गाणं सेवा आहे.',
      consent2: 'मी सहमत आहे की पेमेंटनंतर माझ्या माहितीच्या आधारे कस्टम गाणं प्रोडक्शन सुरू केलं जाऊ शकतं.',
      consentError: 'पुढे जाण्यासाठी दोन्ही संमती आवश्यक आहेत.',
      submitBtn: '₹999 मध्ये तुमचं गाणं बनवा', trustSecure: 'सुरक्षित पेमेंट', trustSimple: 'सोपी प्रक्रिया',
      trustSupport: 'वैयक्तिक टीम सहाय्य', stickyCta: 'आता ऑर्डर करा',
      ddNoResult: 'कोणताही निकाल मिळाला नाही',
      stepMobileLabel1: 'तुमची माहिती', stepMobileLabel2: 'गाण्याची आवड', stepMobileLabel3: 'पुनरावलोकन आणि पुष्टी',
      grpSenior: 'वरिष्ठ राजकीय नेतृत्व', grpLocal: 'स्थानिक राजकीय नेतृत्व', grpOther: 'इतर',
      loadingText: 'तुमची ऑर्डर तयार होत आहे...',
      networkError: 'काहीतरी तांत्रिक अडचण आली आहे. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.',
      errName: 'कृपया तुमचं नाव टाका.', errPosition: 'कृपया तुमचं पद निवडा.',
      errMobile: 'कृपया 10 अंकी योग्य मोबाइल नंबर टाका.',
      errGram: 'कृपया ग्राम पंचायतचं नाव टाका.',
      errFocus: 'कृपया गाण्याचा फोकस निवडा.', errStyle: 'कृपया म्युझिक स्टाइल निवडा.',
      errPurpose: 'कृपया गाण्याचा उद्देश निवडा.', errParty: 'कृपया तुमचा पक्ष निवडा.',
      errOtherParty: 'कृपया पक्षाचं नाव टाका.', errOtherDesig: 'कृपया तुमचं पद टाका.',
      errState: 'कृपया तुमचं राज्य निवडा.',
      summaryName: 'नाव', summaryPosition: 'पद', summaryParty: 'पक्ष', summaryState: 'राज्य',
      summaryMobile: 'व्हॉट्सॲप', summaryArea: 'परिसर', summaryGram: 'ग्राम पंचायत',
      summaryStyle: 'म्युझिक स्टाइल', summaryFocus: 'गाणं फोकस', summaryPurpose: 'गाणं उद्देश',
      summaryMessage: 'खास संदेश'
    },
    mal: {
      introBadge: '₹999 • कस्टम गाणो • पर्सनल टीम सहायता',
      introTitle: 'थारो प्रोफेशनल गाणो बणावण खातर जाणकारी द्यो',
      introSub: 'बस 2 मिनट में बेसिक जाणकारी भरो — बाकी काम म्हारी टीम करसी।',
      step1Label: 'थारी जाणकारी', step2Label: 'गाणा री पसंद', step3Label: 'कन्फर्म',
      s1Title: 'थारी जाणकारी', s1Helper: 'बस कुछ बेसिक जाणकारी द्यो ताकि म्हारी टीम थारो गाणो सही तरीके सैं तैयार कर सके।',
      stateLabel: 'थारो राज्य चुणो', statePlaceholder: 'राज्य चुणो', stateSearch: 'राज्य खोजो...',
      stateError: 'कृपया थारो राज्य चुणो।', langLabel: 'भाषा चुणो',
      nameLabel: 'थारो पूरो नाम', namePlaceholder: 'जियां — महेंद्र सिंह', nameError: 'कृपया थारो नाम दर्ज करो।',
      positionLabel: 'राजनीतिक पद', positionPlaceholder: 'पद चुणो', positionSearch: 'पद खोजो...',
      positionError: 'कृपया थारो पद चुणो।', otherDesignationLabel: 'थारो पद लिखो',
      otherDesignationPlaceholder: 'थारो पद लिखो', otherDesignationError: 'कृपया थारो पद दर्ज करो।',
      gramPanchayatLabel: 'ग्राम पंचायत', gramPanchayatPlaceholder: 'जियां — ग्राम पंचायत बगरू',
      gramPanchayatError: 'कृपया ग्राम पंचायत रो नाम दर्ज करो।',
      partyLabel: 'पार्टी', partyPlaceholder: 'पार्टी चुणो', partySearch: 'पार्टी खोजो...',
      partyError: 'कृपया थारी पार्टी चुणो।', otherPartyLabel: 'पार्टी रो नाम',
      otherPartyPlaceholder: 'थारी पार्टी रो नाम लिखो', otherPartyError: 'कृपया पार्टी रो नाम दर्ज करो।',
      whatsappLabel: 'व्हाट्सऐप नंबर', whatsappPlaceholder: '10 अंकां रो मोबाइल नंबर',
      whatsappHelper: 'इणै नंबर पर म्हारी टीम थां सैं संपर्क करसी।',
      whatsappError: 'कृपया 10 अंकां रो सही मोबाइल नंबर दर्ज करो।',
      areaLabel: 'थारो क्षेत्र', areaPlaceholder: 'जियां — जयपुर, राजस्थान',
      nextBtn: 'आगे बढ़ो', backBtn: 'वापस',
      s2Title: 'गाणा री पसंद', s2Helper: 'थारी पसंद बतावो — बाकी जिम्मेदारी म्हारी टीम री है।',
      musicStyleLabel: 'थारे गाणा रो म्यूजिक स्टाइल चुणो', musicStyleError: 'कृपया Music Style चुणो।',
      songFocusLabel: 'गाणा रो मुख्य फोकस काई है?', songFocusError: 'कृपया गाणा रो Focus चुणो।',
      songPurposeLabel: 'गाणा रो उद्देश्य काई है?', songPurposeError: 'कृपया गाणा रो उद्देश्य चुणो।',
      otherPurposePlaceholder: 'अन्य उद्देश्य लिखो (ऑप्शनल)',
      specialLabel: 'कोई खास संदेश?', specialPlaceholder: 'जियां — कोई नारो, गांव रो नाम या थारो संदेश...',
      s3Title: 'समीक्षा अर पुष्टि', s3Helper: 'पेमेंट सैं पैली थारी जाणकारी एक बार जांच लो।',
      reviewInfoTitle: 'थारी जाणकारी', reviewSongTitle: 'गाणा री पसंद', editBtn: 'बदलो',
      reassureTitle: 'बाकी काम म्हारी टीम करसी 🎵', reassureText1: 'थां लिरिक्स लिखण या म्यूजिक री जाणकारी देण री जरूरत कोनी।',
      reassureText2: 'पेमेंट रै बाद म्हारी टीम थां कॉल करसी।',
      priceBadge: 'खास कीमत', priceTitle: '₹999 म्ह थारो कस्टम प्रोफेशनल गाणो',
      feat1: 'थारे नाम रे अनुसार', feat2: 'थारी पहचाण रे अनुसार', feat3: 'कस्टम लिरिक्स',
      feat4: 'प्रोफेशनल म्यूजिक अर वॉइस', feat5: 'क्वालिटी चेक कियो फाइनल गाणो',
      consent1: 'मैंने दी गई जाणकारी नै सही मान्यो है अर समझूं कि यो एक कस्टम गाणो सर्विस है।',
      consent2: 'मैं सहमत हूं कि पेमेंट रै बाद म्हारी जाणकारी रे आधार पर कस्टम गाणो प्रोडक्शन शुरू करियो जा सके।',
      consentError: 'आगे बढ़ण खातर दोनूं सहमति जरूरी है।',
      submitBtn: '₹999 म्ह थारो गाणो बणवाओ', trustSecure: 'सुरक्षित पेमेंट', trustSimple: 'सरल प्रक्रिया',
      trustSupport: 'पर्सनल टीम सहायता', stickyCta: 'अबै ऑर्डर करो',
      ddNoResult: 'कोई परिणाम कोनी मिल्यो',
      stepMobileLabel1: 'थारी जाणकारी', stepMobileLabel2: 'गाणा री पसंद', stepMobileLabel3: 'समीक्षा अर पुष्टि',
      grpSenior: 'वरिष्ठ राजनीतिक नेतृत्व', grpLocal: 'स्थानीय राजनीतिक नेतृत्व', grpOther: 'अन्य',
      loadingText: 'थारो ऑर्डर तैयार करियो जा रह्यो है...',
      networkError: 'कुछ तकनीकी समस्या आ गई है। कृपया कुछ देर बाद दोबारा कोशिश करो।',
      errName: 'कृपया थारो नाम दर्ज करो।', errPosition: 'कृपया थारो पद चुणो।',
      errMobile: 'कृपया 10 अंकां रो सही मोबाइल नंबर दर्ज करो।',
      errGram: 'कृपया ग्राम पंचायत रो नाम दर्ज करो।',
      errFocus: 'कृपया गाणा रो फोकस चुणो।', errStyle: 'कृपया म्यूजिक स्टाइल चुणो।',
      errPurpose: 'कृपया गाणा रो उद्देश्य चुणो।', errParty: 'कृपया थारी पार्टी चुणो।',
      errOtherParty: 'कृपया पार्टी रो नाम दर्ज करो।', errOtherDesig: 'कृपया थारो पद दर्ज करो।',
      errState: 'कृपया थारो राज्य चुणो।',
      summaryName: 'नाम', summaryPosition: 'पद', summaryParty: 'पार्टी', summaryState: 'राज्य',
      summaryMobile: 'व्हाट्सऐप', summaryArea: 'क्षेत्र', summaryGram: 'ग्राम पंचायत',
      summaryStyle: 'म्यूजिक स्टाइल', summaryFocus: 'गाणा फोकस', summaryPurpose: 'गाणा उद्देश्य',
      summaryMessage: 'खास संदेश'
    },
    ta: {
      introBadge: '₹999 • கஸ்டம் பாடல் • தனிப்பட்ட குழு உதவி',
      introTitle: 'உங்கள் தொழில்முறை பாடலை உருவாக்க விவரங்களை வழங்குங்கள்',
      introSub: '2 நிமிடங்களில் அடிப்படை தகவலை நிரப்புங்கள் — மீதமுள்ளதை எங்கள் குழு செய்யும்.',
      step1Label: 'உங்கள் தகவல்', step2Label: 'பாடல் விருப்பம்', step3Label: 'உறுதிப்படுத்தல்',
      s1Title: 'உங்கள் தகவல்', s1Helper: 'சில அடிப்படை விவரங்களை வழங்குங்கள், அதன் மூலம் உங்கள் பாடலை சரியாக தயாரிக்க முடியும்.',
      stateLabel: 'உங்கள் மாநிலத்தை தேர்ந்தெடுக்கவும்', statePlaceholder: 'மாநிலத்தை தேர்ந்தெடுக்கவும்', stateSearch: 'மாநிலத்தை தேடுங்கள்...',
      stateError: 'உங்கள் மாநிலத்தை தேர்ந்தெடுக்கவும்.', langLabel: 'மொழியை தேர்ந்தெடுக்கவும்',
      nameLabel: 'உங்கள் முழு பெயர்', namePlaceholder: 'உதா. — மகேந்திர சிங்', nameError: 'உங்கள் பெயரை உள்ளிடவும்.',
      positionLabel: 'அரசியல் பதவி', positionPlaceholder: 'பதவியை தேர்ந்தெடுக்கவும்', positionSearch: 'பதவியை தேடுங்கள்...',
      positionError: 'உங்கள் பதவியை தேர்ந்தெடுக்கவும்.', otherDesignationLabel: 'உங்கள் பதவியை எழுதுங்கள்',
      otherDesignationPlaceholder: 'உங்கள் பதவியை எழுதுங்கள்', otherDesignationError: 'உங்கள் பதவியை உள்ளிடவும்.',
      gramPanchayatLabel: 'கிராம பஞ்சாயத்து', gramPanchayatPlaceholder: 'உதா. — கிராம பஞ்சாயத்து பக்ரு',
      gramPanchayatError: 'கிராம பஞ்சாயத்து பெயரை உள்ளிடவும்.',
      partyLabel: 'கட்சி', partyPlaceholder: 'கட்சியை தேர்ந்தெடுக்கவும்', partySearch: 'கட்சியை தேடுங்கள்...',
      partyError: 'உங்கள் கட்சியை தேர்ந்தெடுக்கவும்.', otherPartyLabel: 'கட்சி பெயர்',
      otherPartyPlaceholder: 'உங்கள் கட்சி பெயரை எழுதுங்கள்', otherPartyError: 'கட்சி பெயரை உள்ளிடவும்.',
      whatsappLabel: 'வாட்ஸ்அப் எண்', whatsappPlaceholder: '10 இலக்க மொபைல் எண்',
      whatsappHelper: 'இந்த எண்ணில் எங்கள் குழு உங்களை தொடர்பு கொள்ளும்.',
      whatsappError: '10 இலக்க சரியான மொபைல் எண்ணை உள்ளிடவும்.',
      areaLabel: 'உங்கள் பகுதி', areaPlaceholder: 'உதா. — ஜெய்ப்பூர், ராஜஸ்தான்',
      nextBtn: 'முன்னே செல்', backBtn: 'பின்',
      s2Title: 'பாடல் விருப்பம்', s2Helper: 'உங்கள் விருப்பத்தை சொல்லுங்கள் — மீதமுள்ள பொறுப்பு எங்கள் குழுவின்.',
      musicStyleLabel: 'உங்கள் பாடலின் இசை பாணியை தேர்ந்தெடுக்கவும்', musicStyleError: 'இசை பாணியை தேர்ந்தெடுக்கவும்.',
      songFocusLabel: 'உங்கள் பாடலின் முக்கிய கவனம் என்ன?', songFocusError: 'பாடல் கவனத்தை தேர்ந்தெடுக்கவும்.',
      songPurposeLabel: 'உங்கள் பாடலின் நோக்கம் என்ன?', songPurposeError: 'பாடல் நோக்கத்தை தேர்ந்தெடுக்கவும்.',
      otherPurposePlaceholder: 'மற்ற நோக்கத்தை எழுதுங்கள் (விருப்பம்)',
      specialLabel: 'சிறப்பு செய்தி ஏதேனும்?', specialPlaceholder: 'உதா. — ஒரு முழக்கம், கிராம பெயர் அல்லது உங்கள் செய்தி...',
      s3Title: 'மதிப்பாய்வு & உறுதிப்படுத்தல்', s3Helper: 'பணம் செலுத்துவதற்கு முன் உங்கள் தகவலை சரிபார்க்கவும்.',
      reviewInfoTitle: 'உங்கள் தகவல்', reviewSongTitle: 'பாடல் விருப்பம்', editBtn: 'மாற்று',
      reassureTitle: 'மீதமுள்ளதை எங்கள் குழு செய்யும் 🎵', reassureText1: 'பாடல் வரிகளை எழுதவோ இசை விவரங்களை வழங்கவோ தேவையில்லை.',
      reassureText2: 'பணம் செலுத்திய பிறகு எங்கள் குழு உங்களை அழைக்கும்.',
      priceBadge: 'சிறப்பு விலை', priceTitle: '₹999 இல் உங்கள் கஸ்டம் தொழில்முறை பாடல்',
      feat1: 'உங்கள் பெயரின்படி', feat2: 'உங்கள் அடையாளத்தின்படி', feat3: 'கஸ்டம் பாடல் வரிகள்',
      feat4: 'தொழில்முறை இசை & குரல்', feat5: 'தரம் சரிபார்க்கப்பட்ட இறுதி பாடல்',
      consent1: 'நான் வழங்கிய தகவல் சரியானது என்று உறுதிப்படுத்துகிறேன், இது ஒரு கஸ்டம் பாடல் சேவை என்று புரிந்துகொள்கிறேன்.',
      consent2: 'பணம் செலுத்திய பிறகு எனது தகவலின் அடிப்படையில் கஸ்டம் பாடல் தயாரிப்பு தொடங்கலாம் என்று ஒப்புக்கொள்கிறேன்.',
      consentError: 'தொடர இரண்டு ஒப்புதல்களும் தேவை.',
      submitBtn: '₹999 இல் உங்கள் பாடலை உருவாக்குங்கள்', trustSecure: 'பாதுகாப்பான பணம்', trustSimple: 'எளிய செயல்முறை',
      trustSupport: 'தனிப்பட்ட குழு உதவி', stickyCta: 'இப்போது ஆர்டர் செய்',
      ddNoResult: 'முடிவுகள் இல்லை',
      stepMobileLabel1: 'உங்கள் தகவல்', stepMobileLabel2: 'பாடல் விருப்பம்', stepMobileLabel3: 'மதிப்பாய்வு & உறுதிப்படுத்தல்',
      grpSenior: 'மூ בכுத்து அரசியல் தலைமை', grpLocal: 'உள்ளூர் அரசியல் தலைமை', grpOther: 'மற்றவை',
      loadingText: 'உங்கள் ஆர்டர் தயாராகிறது...',
      networkError: 'தொழில்நுட்ப சிக்கல் ஏற்பட்டது. சிறிது நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.',
      errName: 'உங்கள் பெயரை உள்ளிடவும்.', errPosition: 'உங்கள் பதவியை தேர்ந்தெடுக்கவும்.',
      errMobile: '10 இலக்க சரியான மொபைல் எண்ணை உள்ளிடவும்.',
      errGram: 'கிராம பஞ்சாயத்து பெயரை உள்ளிடவும்.',
      errFocus: 'பாடல் கவனத்தை தேர்ந்தெடுக்கவும்.', errStyle: 'இசை பாணியை தேர்ந்தெடுக்கவும்.',
      errPurpose: 'பாடல் நோக்கத்தை தேர்ந்தெடுக்கவும்.', errParty: 'உங்கள் கட்சியை தேர்ந்தெடுக்கவும்.',
      errOtherParty: 'கட்சி பெயரை உள்ளிடவும்.', errOtherDesig: 'உங்கள் பதவியை உள்ளிடவும்.',
      errState: 'உங்கள் மாநிலத்தை தேர்ந்தெடுக்கவும்.',
      summaryName: 'பெயர்', summaryPosition: 'பதவி', summaryParty: 'கட்சி', summaryState: 'மாநிலம்',
      summaryMobile: 'வாட்ஸ்அப்', summaryArea: 'பகுதி', summaryGram: 'கிராம பஞ்சாயத்து',
      summaryStyle: 'இசை பாணி', summaryFocus: 'பாடல் கவனம்', summaryPurpose: 'பாடல் நோக்கம்',
      summaryMessage: 'சிறப்பு செய்தி'
    },
    kn: {
      introBadge: '₹999 • ಕಸ್ಟಮ್ ಹಾಡು • ವೈಯಕ್ತಿಕ ತಂಡ ಸಹಾಯ',
      introTitle: 'ನಿಮ್ಮ ವೃತ್ತಿಪರ ಹಾಡನ್ನು ರಚಿಸಲು ಮಾಹಿತಿ ನೀಡಿ',
      introSub: 'ಕೇವಲ 2 ನಿಮಿಷಗಳಲ್ಲಿ ಮೂಲ ಮಾಹಿತಿ ಭರ್ತಿ ಮಾಡಿ — ಉಳಿದದ್ದನ್ನು ನಮ್ಮ ತಂಡ ಮಾಡುತ್ತದೆ.',
      step1Label: 'ನಿಮ್ಮ ಮಾಹಿತಿ', step2Label: 'ಹಾಡಿನ ಆಯ್ಕೆ', step3Label: 'ದೃಢೀಕರಣ',
      s1Title: 'ನಿಮ್ಮ ಮಾಹಿತಿ', s1Helper: 'ಕೆಲವು ಮೂಲ ವಿವರಗಳನ್ನು ನೀಡಿ, ಇದರಿಂದ ನಿಮ್ಮ ಹಾಡನ್ನು ಸರಿಯಾಗಿ ತಯಾರಿಸಬಹುದು.',
      stateLabel: 'ನಿಮ್ಮ ರಾಜ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ', statePlaceholder: 'ರಾಜ್ಯ ಆಯ್ಕೆಮಾಡಿ', stateSearch: 'ರಾಜ್ಯ ಹುಡುಕಿ...',
      stateError: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ರಾಜ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ.', langLabel: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
      nameLabel: 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು', namePlaceholder: 'ಉದಾ. — ಮಹೇಂದ್ರ ಸಿಂಗ್', nameError: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ನಮೂದಿಸಿ.',
      positionLabel: 'ರಾಜಕೀಯ ಹುದ್ದೆ', positionPlaceholder: 'ಹುದ್ದೆ ಆಯ್ಕೆಮಾಡಿ', positionSearch: 'ಹುದ್ದೆ ಹುಡುಕಿ...',
      positionError: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹುದ್ದೆ ಆಯ್ಕೆಮಾಡಿ.', otherDesignationLabel: 'ನಿಮ್ಮ ಹುದ್ದೆ ಬರೆಯಿರಿ',
      otherDesignationPlaceholder: 'ನಿಮ್ಮ ಹುದ್ದೆ ಬರೆಯಿರಿ', otherDesignationError: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹುದ್ದೆ ನಮೂದಿಸಿ.',
      gramPanchayatLabel: 'ಗ್ರಾಮ ಪಂಚಾಯತ್', gramPanchayatPlaceholder: 'ಉದಾ. — ಗ್ರಾಮ ಪಂಚಾಯತ್ ಬಗ್ರು',
      gramPanchayatError: 'ದಯವಿಟ್ಟು ಗ್ರಾಮ ಪಂಚಾಯತ್ ಹೆಸರು ನಮೂದಿಸಿ.',
      partyLabel: 'ಪಕ್ಷ', partyPlaceholder: 'ಪಕ್ಷ ಆಯ್ಕೆಮಾಡಿ', partySearch: 'ಪಕ್ಷ ಹುಡುಕಿ...',
      partyError: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪಕ್ಷ ಆಯ್ಕೆಮಾಡಿ.', otherPartyLabel: 'ಪಕ್ಷದ ಹೆಸರು',
      otherPartyPlaceholder: 'ನಿಮ್ಮ ಪಕ್ಷದ ಹೆಸರು ಬರೆಯಿರಿ', otherPartyError: 'ದಯವಿಟ್ಟು ಪಕ್ಷದ ಹೆಸರು ನಮೂದಿಸಿ.',
      whatsappLabel: 'ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆ', whatsappPlaceholder: '10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      whatsappHelper: 'ಈ ಸಂಖ್ಯೆಗೆ ನಮ್ಮ ತಂಡ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ.',
      whatsappError: 'ದಯವಿಟ್ಟು 10 ಅಂಕಿಯ ಸರಿಯಾದ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.',
      areaLabel: 'ನಿಮ್ಮ ಪ್ರದೇಶ', areaPlaceholder: 'ಉದಾ. — ಜೈಪುರ, ರಾಜಸ್ಥಾನ',
      nextBtn: 'ಮುಂದೆ ಹೋಗಿ', backBtn: 'ಹಿಂದೆ',
      s2Title: 'ಹಾಡಿನ ಆಯ್ಕೆ', s2Helper: 'ನಿಮ್ಮ ಆಯ್ಕೆ ತಿಳಿಸಿ — ಉಳಿದ ಜವಾಬ್ದಾರಿ ನಮ್ಮ ತಂಡದ್ದು.',
      musicStyleLabel: 'ನಿಮ್ಮ ಹಾಡಿನ ಸಂಗೀತ ಶೈಲಿ ಆಯ್ಕೆಮಾಡಿ', musicStyleError: 'ದಯವಿಟ್ಟು ಸಂಗೀತ ಶೈಲಿ ಆಯ್ಕೆಮಾಡಿ.',
      songFocusLabel: 'ನಿಮ್ಮ ಹಾಡಿನ ಮುಖ್ಯ ಗಮನ ಏನು?', songFocusError: 'ದಯವಿಟ್ಟು ಹಾಡಿನ ಗಮನ ಆಯ್ಕೆಮಾಡಿ.',
      songPurposeLabel: 'ನಿಮ್ಮ ಹಾಡಿನ ಉದ್ದೇಶ ಏನು?', songPurposeError: 'ದಯವಿಟ್ಟು ಹಾಡಿನ ಉದ್ದೇಶ ಆಯ್ಕೆಮಾಡಿ.',
      otherPurposePlaceholder: 'ಇತರ ಉದ್ದೇಶ ಬರೆಯಿರಿ (ಐಚ್ಛಿಕ)',
      specialLabel: 'ಯಾವುದೇ ವಿಶೇಷ ಸಂದೇಶ?', specialPlaceholder: 'ಉದಾ. — ಘೋಷಣೆ, ಗ್ರಾಮದ ಹೆಸರು ಅಥವಾ ನಿಮ್ಮ ಸಂದೇಶ...',
      s3Title: 'ಪರಿಶೀಲನೆ ಮತ್ತು ದೃಢೀಕರಣ', s3Helper: 'ಪಾವತಿಗೆ ಮೊದಲು ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
      reviewInfoTitle: 'ನಿಮ್ಮ ಮಾಹಿತಿ', reviewSongTitle: 'ಹಾಡಿನ ಆಯ್ಕೆ', editBtn: 'ಬದಲಾಯಿಸಿ',
      reassureTitle: 'ಉಳಿದದ್ದನ್ನು ನಮ್ಮ ತಂಡ ಮಾಡುತ್ತದೆ 🎵', reassureText1: 'ನೀವು ಸಾಹಿತ್ಯ ಬರೆಯುವ ಅಥವಾ ಸಂಗೀತ ವಿವರ ನೀಡುವ ಅಗತ್ಯವಿಲ್ಲ.',
      reassureText2: 'ಪಾವತಿಯ ನಂತರ ನಮ್ಮ ತಂಡ ನಿಮಗೆ ಕರೆ ಮಾಡುತ್ತದೆ.',
      priceBadge: 'ವಿಶೇಷ ಬೆಲೆ', priceTitle: '₹999 ರಲ್ಲಿ ನಿಮ್ಮ ಕಸ್ಟಮ್ ವೃತ್ತಿಪರ ಹಾಡು',
      feat1: 'ನಿಮ್ಮ ಹೆಸರಿನ ಪ್ರಕಾರ', feat2: 'ನಿಮ್ಮ ಗುರುತಿನ ಪ್ರಕಾರ', feat3: 'ಕಸ್ಟಮ್ ಸಾಹಿತ್ಯ',
      feat4: 'ವೃತ್ತಿಪರ ಸಂಗೀತ ಮತ್ತು ಧ್ವನಿ', feat5: 'ಗುಣಮಟ್ಟ ಪರಿಶೀಲಿಸಿದ ಅಂತಿಮ ಹಾಡು',
      consent1: 'ನೀಡಿದ ಮಾಹಿತಿ ಸರಿಯಾಗಿದೆ ಎಂದು ದೃಢೀಕರಿಸುತ್ತೇನೆ ಮತ್ತು ಇದು ಕಸ್ಟಮ್ ಹಾಡು ಸೇವೆ ಎಂದು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತೇನೆ.',
      consent2: 'ಪಾವತಿಯ ನಂತರ ನನ್ನ ಮಾಹಿತಿಯ ಆಧಾರದ ಮೇಲೆ ಕಸ್ಟಮ್ ಹಾಡು ಉತ್ಪಾದನೆ ಪ್ರಾರಂಭಿಸಬಹುದು ಎಂದು ಒಪ್ಪುತ್ತೇನೆ.',
      consentError: 'ಮುಂದುವರಿಯಲು ಎರಡೂ ಒಪ್ಪಿಗೆಗಳು ಅಗತ್ಯ.',
      submitBtn: '₹999 ರಲ್ಲಿ ನಿಮ್ಮ ಹಾಡು ಮಾಡಿಸಿ', trustSecure: 'ಸುರಕ್ಷಿತ ಪಾವತಿ', trustSimple: 'ಸರಳ ಪ್ರಕ್ರಿಯೆ',
      trustSupport: 'ವೈಯಕ್ತಿಕ ತಂಡ ಸಹಾಯ', stickyCta: 'ಈಗ ಆರ್ಡರ್ ಮಾಡಿ',
      ddNoResult: 'ಯಾವುದೇ ಫಲಿತಾಂಶ ಸಿಗಲಿಲ್ಲ',
      stepMobileLabel1: 'ನಿಮ್ಮ ಮಾಹಿತಿ', stepMobileLabel2: 'ಹಾಡಿನ ಆಯ್ಕೆ', stepMobileLabel3: 'ಪರಿಶೀಲನೆ ಮತ್ತು ದೃಢೀಕರಣ',
      grpSenior: 'ಹಿರಿಯ ರಾಜಕೀಯ ನಾಯಕತ್ವ', grpLocal: 'ಸ್ಥಳೀಯ ರಾಜಕೀಯ ನಾಯಕತ್ವ', grpOther: 'ಇತರೆ',
      loadingText: 'ನಿಮ್ಮ ಆರ್ಡರ್ ತಯಾರಾಗುತ್ತಿದೆ...',
      networkError: 'ತಾಂತ್ರಿಕ ಸಮಸ್ಯೆ ಉಂಟಾಗಿದೆ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      errName: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ನಮೂದಿಸಿ.', errPosition: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹುದ್ದೆ ಆಯ್ಕೆಮಾಡಿ.',
      errMobile: 'ದಯವಿಟ್ಟು 10 ಅಂಕಿಯ ಸರಿಯಾದ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.',
      errGram: 'ದಯವಿಟ್ಟು ಗ್ರಾಮ ಪಂಚಾಯತ್ ಹೆಸರು ನಮೂದಿಸಿ.',
      errFocus: 'ದಯವಿಟ್ಟು ಹಾಡಿನ ಗಮನ ಆಯ್ಕೆಮಾಡಿ.', errStyle: 'ದಯವಿಟ್ಟು ಸಂಗೀತ ಶೈಲಿ ಆಯ್ಕೆಮಾಡಿ.',
      errPurpose: 'ದಯವಿಟ್ಟು ಹಾಡಿನ ಉದ್ದೇಶ ಆಯ್ಕೆಮಾಡಿ.', errParty: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪಕ್ಷ ಆಯ್ಕೆಮಾಡಿ.',
      errOtherParty: 'ದಯವಿಟ್ಟು ಪಕ್ಷದ ಹೆಸರು ನಮೂದಿಸಿ.', errOtherDesig: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹುದ್ದೆ ನಮೂದಿಸಿ.',
      errState: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ರಾಜ್ಯ ಆಯ್ಕೆಮಾಡಿ.',
      summaryName: 'ಹೆಸರು', summaryPosition: 'ಹುದ್ದೆ', summaryParty: 'ಪಕ್ಷ', summaryState: 'ರಾಜ್ಯ',
      summaryMobile: 'ವಾಟ್ಸಾಪ್', summaryArea: 'ಪ್ರದೇಶ', summaryGram: 'ಗ್ರಾಮ ಪಂಚಾಯತ್',
      summaryStyle: 'ಸಂಗೀತ ಶೈಲಿ', summaryFocus: 'ಹಾಡಿನ ಗಮನ', summaryPurpose: 'ಹಾಡಿನ ಉದ್ದೇಶ',
      summaryMessage: 'ವಿಶೇಷ ಸಂದೇಶ'
    }
  };

  /* ============================================================
     STATE CONFIG — regional language + music styles
     ============================================================ */
  const STATE_CONFIG = {
    punjab:          { label: 'Punjab',          regionalLang: 'pa',   regionalName: 'ਪੰਜਾਬੀ' },
    up:              { label: 'Uttar Pradesh',   regionalLang: 'bho',  regionalName: 'भोजपुरी' },
    rajasthan:       { label: 'Rajasthan',       regionalLang: 'raj',  regionalName: 'राजस्थानी' },
    gujarat:         { label: 'Gujarat',         regionalLang: 'gu',   regionalName: 'ગુજરાતી' },
    haryana:         { label: 'Haryana',         regionalLang: 'har',  regionalName: 'हरियाणवी' },
    maharashtra:     { label: 'Maharashtra',     regionalLang: 'mr',   regionalName: 'मराठी' },
    mp:              { label: 'Madhya Pradesh',  regionalLang: 'mal',  regionalName: 'मालवी' },
    tamilnadu:       { label: 'Tamil Nadu',      regionalLang: 'ta',   regionalName: 'தமிழ்' },
    karnataka:       { label: 'Karnataka',       regionalLang: 'kn',   regionalName: 'ಕನ್ನಡ' },
    other:           { label: 'Other',           regionalLang: 'hi',   regionalName: 'हिन्दी' }
  };

  /* Music styles — canonical English values stored in DB */
  const MUSIC_STYLES = {
    punjab:    ['Punjabi Folk','Bhangra','Punjabi DJ','Modern Punjabi','Dhol Beat','Hindi Mix','Our Team Will Suggest'],
    up:        ['Bhojpuri Folk','Bhojpuri DJ','Awadhi Folk','Hindi DJ','Hindi Mix','Powerful Campaign Anthem','Our Team Will Suggest'],
    rajasthan: ['Rajasthani Folk','Marwadi Folk','Rajasthani DJ','Desi DJ','Hindi Mix','Powerful Campaign Anthem','Our Team Will Suggest'],
    gujarat:   ['Gujarati Folk','Gujarati Garba Style','Gujarati DJ','Modern Gujarati','Hindi Mix','Powerful Campaign Anthem','Our Team Will Suggest'],
    haryana:   ['Haryanvi Folk','Haryanvi DJ','Desi Haryanvi','Modern Haryanvi','Hindi Mix','Powerful Campaign Anthem','Our Team Will Suggest'],
    maharashtra:['Marathi Folk','Marathi DJ','Lavani Inspired','Modern Marathi','Hindi Mix','Powerful Campaign Anthem','Our Team Will Suggest'],
    mp:        ['Malwi Folk','Bundeli Folk','MP Traditional Folk','Desi DJ','Hindi Mix','Powerful Campaign Anthem','Our Team Will Suggest'],
    tamilnadu: ['Tamil Folk','Tamil Traditional','Tamil Modern','Tamil DJ','Powerful Campaign Anthem','Our Team Will Suggest'],
    karnataka: ['Kannada Folk','Kannada Traditional','Kannada Modern','Kannada DJ','Powerful Campaign Anthem','Our Team Will Suggest'],
    other:     ['Hindi Mix','Powerful Campaign Anthem','Our Team Will Suggest']
  };

  /* Positions — {label per lang, canonical value} */
  const POSITIONS = [
    { group: 'grpSenior', items: [
      { v:'MLA', l:'विधायक' }, { v:'Ex-MLA', l:'पूर्व विधायक' },
      { v:'MLA Representative', l:'विधायक प्रतिनिधि' }, { v:'MLA Candidate', l:'विधायक प्रत्याशी' },
      { v:'MP', l:'सांसद' }, { v:'Ex-MP', l:'पूर्व सांसद' },
      { v:'MP Candidate', l:'सांसद प्रत्याशी' }, { v:'Minister', l:'मंत्री' },
      { v:'Ex-Minister', l:'पूर्व मंत्री' }, { v:'Party Leader', l:'पार्टी नेता' },
      { v:'State President', l:'प्रदेश अध्यक्ष' }, { v:'District President', l:'जिला अध्यक्ष' }
    ]},
    { group: 'grpLocal', items: [
      { v:'Sarpanch', l:'सरपंच' }, { v:'Gram Pradhan', l:'ग्राम प्रधान' },
      { v:'Panchayat Member', l:'पंचायत सदस्य' }, { v:'Ward Member', l:'वार्ड सदस्य' },
      { v:'Councillor', l:'पार्षद' }, { v:'Ex-Councillor', l:'पूर्व पार्षद' },
      { v:'Mayor', l:'महापौर' }, { v:'Block President', l:'ब्लॉक अध्यक्ष' },
      { v:'Youth Leader', l:'युवा नेता' }, { v:'Party Worker', l:'पार्टी कार्यकर्ता' }
    ]},
    { group: 'grpOther', items: [{ v:'Other', l:'अन्य' }] }
  ];

  const PARTIES = [
    { v:'BJP', l:'भाजपा' }, { v:'Indian National Congress', l:'कांग्रेस' },
    { v:'Aam Aadmi Party', l:'आम आदमी पार्टी' }, { v:'Samajwadi Party', l:'समाजवादी पार्टी' },
    { v:'Bahujan Samaj Party', l:'बहुजन समाज पार्टी' }, { v:'Other', l:'अन्य' }
  ];

  /* Song focus — canonical Hindi values (existing DB values preserved) */
  const SONG_FOCUS = [
    { v:'जनसेवा और जनता से जुड़ाव', icon:'fa-hands-helping' },
    { v:'विकास और क्षेत्र के काम', icon:'fa-chart-line' },
    { v:'नेतृत्व और पहचान', icon:'fa-crown' },
    { v:'जनता का विश्वास और समर्थन', icon:'fa-heart' },
    { v:'चुनाव प्रचार और जनसंपर्क', icon:'fa-bullhorn' },
    { v:'हमारी टीम तय करे', icon:'fa-users-cog' }
  ];

  /* Song purpose — canonical Hindi values */
  const SONG_PURPOSE = [
    { v:'Social Media Reels', l:'सोशल मीडिया रील्स' },
    { v:'Instagram / Facebook Videos', l:'इंस्टाग्राम / फेसबुक वीडियो' },
    { v:'Election Campaign', l:'चुनाव प्रचार' },
    { v:'Public Meetings and Rallies', l:'जनसभा और रैली' },
    { v:'WhatsApp Sharing', l:'व्हाट्सऐप शेयरिंग' },
    { v:'Promotional Videos', l:'प्रमोशनल वीडियो' },
    { v:'Personal Political Branding', l:'व्यक्तिगत राजनीतिक ब्रांडिंग' },
    { v:'Other', l:'अन्य' }
  ];

  /* Sarpanch hides party; canonical value 'Sarpanch' */
  const SARPANCH_VALUES = ['Sarpanch', 'Gram Pradhan'];

  /* ============================================================
     HELPERS
     ============================================================ */
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  let currentLang = 'hi';
  const state = { stateKey: '', regionLangSet: false, musicStyle: [], songFocus: [], songPurpose: [] };

  function t(key) {
    const dict = I18N[currentLang] || I18N.hi;
    return dict[key] != null ? dict[key] : (I18N.hi[key] || key);
  }

  function track(name, params) {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, Object.assign({}, params || {})); } catch(_) {}
  }

  function getUtmParams() {
    const p = new URLSearchParams(window.location.search);
    return {
      utmSource: p.get('utm_source') || '', utmMedium: p.get('utm_medium') || '',
      utmCampaign: p.get('utm_campaign') || '', utmContent: p.get('utm_content') || '',
      utmTerm: p.get('utm_term') || ''
    };
  }

  function getAttribution() {
    try { const raw = sessionStorage.getItem('ig_attribution'); if (raw) return JSON.parse(raw); } catch (_) {}
    const p = new URLSearchParams(window.location.search);
    return {
      utm_source: p.get('utm_source') || '', utm_medium: p.get('utm_medium') || '',
      utm_campaign: p.get('utm_campaign') || '', utm_content: p.get('utm_content') || '',
      utm_term: p.get('utm_term') || '', fbclid: p.get('fbclid') || '', landing_page: '/custom-song/'
    };
  }

  function esc(s) {
    if (s == null) return '';
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  }

  function scrollToTop() {
    const el = $('#ofFormTop');
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.pageYOffset - 12;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }

  function scrollToField(el) {
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.pageYOffset - 20;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }

  /* ---------- i18n application ---------- */
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang] || I18N.hi;
    $$('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] != null) el.textContent = dict[k];
    });
    $$('[data-i18n-ph]').forEach(el => {
      const k = el.getAttribute('data-i18n-ph');
      if (dict[k] != null) el.setAttribute('placeholder', dict[k]);
    });
    document.documentElement.lang = lang === 'pa' ? 'pa' : lang === 'gu' ? 'gu' : lang === 'ta' ? 'ta' : lang === 'kn' ? 'kn' : lang === 'mr' ? 'mr' : lang === 'en' ? 'en' : 'hi';
    // language buttons active state
    $$('.of-lang-btn').forEach(b => b.classList.toggle('is-active', b.getAttribute('data-lang') === lang));
    // re-render dynamic lists
    renderMusicStyles();
    renderSongFocus();
    renderSongPurpose();
    renderPositions();
    renderParties();
    if (currentStep === 3) buildReview();
    // update mobile step label
    updateMobileStepLabel();
  }

  function updateMobileStepLabel() {
    const ml = $('#ofMobileStepLabel');
    if (!ml) return;
    const map = { 1: 'stepMobileLabel1', 2: 'stepMobileLabel2', 3: 'stepMobileLabel3' };
    ml.textContent = t(map[currentStep]);
  }

  /* ============================================================
     SEARCHABLE DROPDOWN (support label/value objects)
     ============================================================ */
  class SearchableDropdown {
    constructor(opts) {
      Object.assign(this, opts);
      this.trigger = document.getElementById(this.triggerId);
      this.triggerText = document.getElementById(this.triggerTextId);
      this.searchInput = document.getElementById(this.searchId);
      this.list = document.getElementById(this.listId);
      this.dropdown = document.getElementById(this.dropdownId);
      this.hiddenInput = document.getElementById(this.hiddenId);
      this.selectedValue = '';
      this.highlightedIndex = -1;
      this.items = opts.items || [];
      this.filteredItems = [...this.items];
      this.onChange = opts.onChange || (() => {});
      this.init();
    }
    init() {
      this.renderList();
      this.trigger.addEventListener('click', e => { e.stopPropagation(); this.toggle(); });
      this.searchInput.addEventListener('input', () => this.filter(this.searchInput.value));
      this.searchInput.addEventListener('keydown', e => this.handleKeydown(e));
      document.addEventListener('click', e => { if (!this.dropdown.contains(e.target)) this.close(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && this.dropdown.classList.contains('is-open')) this.close(); });
    }
    setItems(items) { this.items = items; this.filteredItems = [...items]; this.renderList(); }
    renderList() {
      this.list.innerHTML = '';
      if (this.filteredItems.length === 0) {
        const e = document.createElement('li');
        e.className = 'of-dropdown__empty';
        e.textContent = t('ddNoResult');
        this.list.appendChild(e);
        return;
      }
      this.filteredItems.forEach((item, i) => {
        const li = document.createElement('li');
        li.className = 'of-dropdown__option';
        li.setAttribute('role', 'option');
        li.setAttribute('data-value', item.value);
        if (item.value === this.selectedValue) {
          li.classList.add('is-selected');
          li.setAttribute('aria-selected', 'true');
        }
        li.innerHTML = `<span>${esc(item.label)}</span><i class="fas fa-check"></i>`;
        li.addEventListener('click', e => { e.stopPropagation(); this.select(item.value); });
        li.addEventListener('mouseenter', () => { this.highlightedIndex = i; this.updateHighlight(); });
        this.list.appendChild(li);
      });
    }
    filter(q) {
      const s = q.toLowerCase().trim();
      this.filteredItems = this.items.filter(x => x.label.toLowerCase().includes(s) || x.value.toLowerCase().includes(s));
      this.renderList();
      this.highlightedIndex = -1;
    }
    handleKeydown(e) {
      const opts = $$('.of-dropdown__option', this.list);
      if (!opts.length) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); this.highlightedIndex = Math.min(this.highlightedIndex + 1, opts.length - 1); this.updateHighlight(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); this.highlightedIndex = Math.max(this.highlightedIndex - 1, 0); this.updateHighlight(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (this.highlightedIndex >= 0) this.select(opts[this.highlightedIndex].getAttribute('data-value')); }
    }
    updateHighlight() {
      $$('.of-dropdown__option', this.list).forEach((o, i) => o.classList.toggle('is-highlighted', i === this.highlightedIndex));
    }
    select(v) {
      const item = this.items.find(x => x.value === v);
      if (!item) return;
      this.selectedValue = v;
      this.triggerText.textContent = item.label;
      this.triggerText.classList.remove('is-placeholder');
      this.hiddenInput.value = v;
      $$('.of-dropdown__option', this.list).forEach(o => {
        const sel = o.getAttribute('data-value') === v;
        o.classList.toggle('is-selected', sel);
        o.setAttribute('aria-selected', sel ? 'true' : 'false');
      });
      this.close(); this.clearError(); this.onChange(v);
    }
    toggle() { this.dropdown.classList.contains('is-open') ? this.close() : this.open(); }
    open() {
      $$('.of-dropdown.is-open').forEach(d => { if (d !== this.dropdown) d.classList.remove('is-open'); });
      this.dropdown.classList.add('is-open');
      this.trigger.setAttribute('aria-expanded', 'true');
      this.searchInput.value = '';
      this.filter('');
      this.highlightedIndex = -1;
      setTimeout(() => this.searchInput.focus(), 50);
    }
    close() {
      this.dropdown.classList.remove('is-open');
      this.trigger.setAttribute('aria-expanded', 'false');
    }
    clearError() {
      this.trigger.classList.remove('is-error');
      const e = document.getElementById(this.hiddenId + '-error');
      if (e) e.classList.remove('is-visible');
    }
    reset() {
      this.selectedValue = '';
      this.triggerText.textContent = this.placeholder;
      this.triggerText.classList.add('is-placeholder');
      this.hiddenInput.value = '';
      this.renderList();
    }
    getValue() { return this.selectedValue; }
  }

  let stateDropdown, roleDropdown, partyDropdown;

  function renderPositions() {
    if (!roleDropdown) return;
    const flat = [];
    POSITIONS.forEach(g => {
      flat.push({ value: g.group, label: '§' + t(g.group), isGroup: true });
      g.items.forEach(it => {
        const lbl = (currentLang === 'en') ? it.v : it.l;
        flat.push({ value: it.v, label: lbl });
      });
    });
    roleDropdown.setItems(flat.filter(x => !x.isGroup));
  }

  function renderParties() {
    if (!partyDropdown) return;
    const items = PARTIES.map(p => ({ value: p.v, label: currentLang === 'en' ? p.v : p.l }));
    partyDropdown.setItems(items);
  }

  /* ---------- Music style / focus / purpose rendering ---------- */
  function renderMusicStyles() {
    const c = $('#musicStyle-cards');
    if (!c || !state.stateKey) { if (c) c.innerHTML = ''; return; }
    const styles = MUSIC_STYLES[state.stateKey] || MUSIC_STYLES.other;
    c.innerHTML = '';
    styles.forEach(s => {
      const div = document.createElement('div');
      div.className = 'of-card-option';
      div.setAttribute('data-value', s);
      div.setAttribute('role', 'checkbox');
      div.setAttribute('aria-checked', state.musicStyle.includes(s) ? 'true' : 'false');
      div.setAttribute('tabindex', '0');
      if (state.musicStyle.includes(s)) div.classList.add('is-selected');
      div.innerHTML = `<span class="of-card-option__label">${esc(s)}</span><span class="of-card-option__check"><i class="fas fa-check"></i></span>`;
      div.addEventListener('click', () => toggleMulti(div, 'musicStyle', s));
      div.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleMulti(div, 'musicStyle', s); } });
      c.appendChild(div);
    });
    $('#musicStyle').value = state.musicStyle.join(', ');
  }

  function renderSongFocus() {
    const c = $('#songFocus-cards');
    if (!c) return;
    c.innerHTML = '';
    SONG_FOCUS.forEach(o => {
      const div = document.createElement('div');
      div.className = 'of-card-option';
      div.setAttribute('data-value', o.v);
      div.setAttribute('role', 'checkbox');
      div.setAttribute('aria-checked', state.songFocus.includes(o.v) ? 'true' : 'false');
      div.setAttribute('tabindex', '0');
      if (state.songFocus.includes(o.v)) div.classList.add('is-selected');
      div.innerHTML = `<i class="fas ${o.icon} of-card-option__icon" style="font-size:1.05rem;color:var(--of-brand);"></i><span class="of-card-option__label">${esc(o.v)}</span><span class="of-card-option__check"><i class="fas fa-check"></i></span>`;
      div.addEventListener('click', () => toggleMulti(div, 'songFocus', o.v));
      div.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleMulti(div, 'songFocus', o.v); } });
      c.appendChild(div);
    });
    $('#songFocus').value = state.songFocus.join(', ');
  }

  function renderSongPurpose() {
    const c = $('#songPurpose-cards');
    if (!c) return;
    c.innerHTML = '';
    SONG_PURPOSE.forEach(o => {
      const div = document.createElement('div');
      div.className = 'of-card-option';
      div.setAttribute('data-value', o.v);
      div.setAttribute('role', 'checkbox');
      div.setAttribute('aria-checked', state.songPurpose.includes(o.v) ? 'true' : 'false');
      div.setAttribute('tabindex', '0');
      if (state.songPurpose.includes(o.v)) div.classList.add('is-selected');
      const label = currentLang === 'en' ? o.v : o.l;
      div.innerHTML = `<span class="of-card-option__label">${esc(label)}</span><span class="of-card-option__check"><i class="fas fa-check"></i></span>`;
      div.addEventListener('click', () => toggleMulti(div, 'songPurpose', o.v));
      div.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleMulti(div, 'songPurpose', o.v); } });
      c.appendChild(div);
    });
    $('#songPurpose').value = state.songPurpose.join(', ');
    updateOtherPurposeField();
  }

  function toggleMulti(card, key, value) {
    const arr = state[key];
    const idx = arr.indexOf(value);
    if (idx >= 0) { arr.splice(idx, 1); card.classList.remove('is-selected'); card.setAttribute('aria-checked', 'false'); }
    else { arr.push(value); card.classList.add('is-selected'); card.setAttribute('aria-checked', 'true'); }
    card.classList.remove('is-error');
    document.getElementById(key + '-error').classList.remove('is-visible');
    document.getElementById(key).value = arr.join(', ');
    if (key === 'songPurpose') updateOtherPurposeField();
  }

  function updateOtherPurposeField() {
    const f = $('#otherPurpose-field');
    if (!f) return;
    if (state.songPurpose.includes('Other')) f.classList.add('is-visible');
    else { f.classList.remove('is-visible'); $('#otherPurpose').value = ''; }
  }

  /* ---------- state change ---------- */
  function handleStateChange(val) {
    state.stateKey = val;
    $('#state').value = val;
    const cfg = STATE_CONFIG[val];
    if (!cfg) return;
    // update regional button label
    const rb = $('#langRegionalBtn');
    if (rb) { rb.textContent = cfg.regionalName; rb.setAttribute('data-lang', cfg.regionalLang); }
    // show language field
    $('#langField').style.display = 'block';
    // switch to regional language by default (if user hasn't manually chosen)
    if (!state.regionLangSet) {
      applyLanguage(cfg.regionalLang);
    }
    // re-render music styles
    state.musicStyle = state.musicStyle.filter(s => (MUSIC_STYLES[val] || []).includes(s));
    renderMusicStyles();
    // apply lang button states
    $$('.of-lang-btn').forEach(b => {
      const l = b.getAttribute('data-lang');
      b.classList.toggle('is-active', l === currentLang);
    });
    $('#state-error').classList.remove('is-visible');
    $('#state-trigger').classList.remove('is-error');
  }

  /* ---------- role/party conditional ---------- */
  function handleRoleChange(role) {
    const isSarpanch = SARPANCH_VALUES.includes(role);
    const isOther = role === 'Other';
    const gpF = $('#gram-panchayat-field');
    const pF = $('#party-field');
    const opF = $('#otherParty-field');
    const odF = $('#otherDesignation-field');
    // other designation
    odF.classList.toggle('is-visible', isOther);
    if (!isOther) { $('#otherDesignation').value = ''; $('#otherDesignation-error').classList.remove('is-visible'); }
    // sarpanch → gram panchayat, hide party
    if (isSarpanch) {
      gpF.classList.add('is-visible');
      pF.classList.remove('is-visible');
      opF.classList.remove('is-visible');
      if (partyDropdown) partyDropdown.reset();
      $('#otherParty').value = '';
      $('#party-error').classList.remove('is-visible');
    } else {
      gpF.classList.remove('is-visible');
      $('#gramPanchayat').value = '';
      $('#gramPanchayat-error').classList.remove('is-visible');
      // party visible for non-sarpanch, non-other? Requirement: show for all relevant. Hide only for Sarpanch.
      pF.classList.add('is-visible');
    }
    // hide party also if role is Other? No — party still relevant for Other designation. Keep visible.
  }

  function handlePartyChange(party) {
    const opF = $('#otherParty-field');
    if (party === 'Other') { opF.classList.add('is-visible'); }
    else { opF.classList.remove('is-visible'); $('#otherParty').value = ''; $('#otherParty-error').classList.remove('is-visible'); }
  }

  /* ============================================================
     STEP NAVIGATION + VALIDATION
     ============================================================ */
  let currentStep = 1;

  function goToStep(step) {
    step = Math.max(1, Math.min(3, step));
    const prevStep = currentStep;
    currentStep = step;

    $$('.of-step-panel').forEach(p => p.classList.toggle('is-active', Number(p.getAttribute('data-step')) === step));
    $$('.of-step-indicator').forEach(ind => {
      const s = Number(ind.getAttribute('data-step'));
      ind.classList.toggle('is-active', s === step);
      ind.classList.toggle('is-complete', s < step);
    });

    const c = String(step).padStart(2, '0') + ' / 03';
    const mc = $('#ofMobileStepCount'); const mf = $('#ofMobileStepFill');
    if (mc) mc.textContent = c;
    if (mf) mf.style.width = ((step / 3) * 100) + '%';
    updateMobileStepLabel();

    if (step === 3) {
      buildReview();
      // Motion: auto-scroll to CTA / price section for conversion
      setTimeout(() => {
        const target = $('#ofPriceCard');
        if (target) {
          const y = target.getBoundingClientRect().top + window.pageYOffset - 20;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        }
      }, 350);
      showStickyCta(true);
    } else {
      showStickyCta(false);
    }

    if (step > prevStep) {
      track('form_step_complete', { step_number: prevStep, step_name: t('step' + prevStep + 'Label') || '' });
      if (step === 3) track('form_review', { value: OFFER_PRICE, currency: 'INR' });
    }
    if (step !== 3) scrollToTop();
  }

  function showStickyCta(show) {
    const el = $('#ofStickyCta');
    if (!el) return;
    if (show && window.matchMedia('(max-width: 719px)').matches) el.classList.add('is-visible');
    else el.classList.remove('is-visible');
  }

  function validateStep(step) {
    let ok = true, firstInvalid = null;
    const mark = (cond, id) => {
      if (!cond) { showError(id); ok = false; if (!firstInvalid) firstInvalid = $('#' + id) || $('#' + id + '-trigger'); }
      else clearError(id);
    };

    if (step === 1) {
      // state
      if (!state.stateKey) { $('#state-trigger').classList.add('is-error'); $('#state-error').classList.add('is-visible'); ok = false; if (!firstInvalid) firstInvalid = $('#state-trigger'); }
      else { $('#state-trigger').classList.remove('is-error'); $('#state-error').classList.remove('is-visible'); }

      const name = $('#name').value.trim();
      if (!name || name.length < 2 || /^\d+$/.test(name)) { showError('name'); ok = false; if (!firstInvalid) firstInvalid = $('#name'); }
      else clearError('name');

      const role = roleDropdown ? roleDropdown.getValue() : '';
      if (!role) { showDropdownError('role'); ok = false; if (!firstInvalid) firstInvalid = $('#role-trigger'); }
      else clearDropdownError('role');

      if (role === 'Other') {
        const od = $('#otherDesignation').value.trim();
        if (!od) { showError('otherDesignation'); ok = false; if (!firstInvalid) firstInvalid = $('#otherDesignation'); }
        else clearError('otherDesignation');
      }

      if (SARPANCH_VALUES.includes(role)) {
        const gp = $('#gramPanchayat').value.trim();
        if (!gp) { showError('gramPanchayat'); ok = false; if (!firstInvalid) firstInvalid = $('#gramPanchayat'); }
        else clearError('gramPanchayat');
      } else {
        const p = partyDropdown ? partyDropdown.getValue() : '';
        if (!p) { showDropdownError('party'); ok = false; if (!firstInvalid) firstInvalid = $('#party-trigger'); }
        else clearDropdownError('party');
        if (p === 'Other') {
          const op = $('#otherParty').value.trim();
          if (!op) { showError('otherParty'); ok = false; if (!firstInvalid) firstInvalid = $('#otherParty'); }
          else clearError('otherParty');
        }
      }

      const m = $('#mobile').value.trim();
      if (!/^[6-9]\d{9}$/.test(m)) { showError('mobile'); ok = false; if (!firstInvalid) firstInvalid = $('#mobile'); }
      else clearError('mobile');
    }

    if (step === 2) {
      if (!state.musicStyle.length) { showCardError('musicStyle'); ok = false; if (!firstInvalid) firstInvalid = $('#musicStyle-cards'); }
      else clearCardError('musicStyle');
      if (!state.songFocus.length) { showCardError('songFocus'); ok = false; if (!firstInvalid) firstInvalid = $('#songFocus-cards'); }
      else clearCardError('songFocus');
      if (!state.songPurpose.length) { showCardError('songPurpose'); ok = false; if (!firstInvalid) firstInvalid = $('#songPurpose-cards'); }
      else clearCardError('songPurpose');
    }

    if (firstInvalid) scrollToField(firstInvalid);
    return ok;
  }

  function showError(id) { const i = document.getElementById(id); const e = document.getElementById(id + '-error'); if (i) i.classList.add('is-error'); if (e) e.classList.add('is-visible'); }
  function clearError(id) { const i = document.getElementById(id); const e = document.getElementById(id + '-error'); if (i) i.classList.remove('is-error'); if (e) e.classList.remove('is-visible'); }
  function showDropdownError(id) { const tr = document.getElementById(id + '-trigger'); const e = document.getElementById(id + '-error'); if (tr) tr.classList.add('is-error'); if (e) e.classList.add('is-visible'); }
  function clearDropdownError(id) { const tr = document.getElementById(id + '-trigger'); const e = document.getElementById(id + '-error'); if (tr) tr.classList.remove('is-error'); if (e) e.classList.remove('is-visible'); }
  function showCardError(id) { $$('#' + id + '-cards .of-card-option').forEach(c => c.classList.add('is-error')); const e = document.getElementById(id + '-error'); if (e) e.classList.add('is-visible'); }
  function clearCardError(id) { $$('#' + id + '-cards .of-card-option').forEach(c => c.classList.remove('is-error')); const e = document.getElementById(id + '-error'); if (e) e.classList.remove('is-visible'); }
  function showConsentError() { $('#consent1-label').classList.add('is-error'); $('#consent2-label').classList.add('is-error'); $('#consent-error').classList.add('is-visible'); }
  function clearConsentError() { $('#consent1-label').classList.remove('is-error'); $('#consent2-label').classList.remove('is-error'); $('#consent-error').classList.remove('is-visible'); }

  /* ============================================================
     REVIEW
     ============================================================ */
  function buildReview() {
    const infoRows = [];
    if (state.stateKey) infoRows.push([t('summaryState'), STATE_CONFIG[state.stateKey].label]);
    if ($('#name').value.trim()) infoRows.push([t('summaryName'), $('#name').value.trim()]);
    const role = roleDropdown ? roleDropdown.getValue() : '';
    if (role) {
      const label = role === 'Other' ? $('#otherDesignation').value.trim() : role;
      infoRows.push([t('summaryPosition'), label]);
    }
    if (SARPANCH_VALUES.includes(role)) {
      if ($('#gramPanchayat').value.trim()) infoRows.push([t('summaryGram'), $('#gramPanchayat').value.trim()]);
    } else {
      const p = partyDropdown ? partyDropdown.getValue() : '';
      if (p) infoRows.push([t('summaryParty'), p === 'Other' ? $('#otherParty').value.trim() : p]);
    }
    if ($('#mobile').value.trim()) infoRows.push([t('summaryMobile'), '+91 ' + $('#mobile').value.trim()]);
    if ($('#area').value.trim()) infoRows.push([t('summaryArea'), $('#area').value.trim()]);
    renderReviewRows('#reviewInfoRows', infoRows);

    const songRows = [];
    if (state.musicStyle.length) songRows.push([t('summaryStyle'), state.musicStyle.join(', ')]);
    if (state.songFocus.length) songRows.push([t('summaryFocus'), state.songFocus.join(', ')]);
    if (state.songPurpose.length) {
      let purpose = state.songPurpose.slice();
      if (purpose.includes('Other')) {
        const op = $('#otherPurpose').value.trim();
        purpose = purpose.map(x => x === 'Other' ? ('Other' + (op ? ': ' + op : '')) : x);
      }
      songRows.push([t('summaryPurpose'), purpose.join(', ')]);
    }
    if ($('#specialMessage').value.trim()) songRows.push([t('summaryMessage'), $('#specialMessage').value.trim()]);
    renderReviewRows('#reviewSongRows', songRows);
  }

  function renderReviewRows(sel, rows) {
    const el = $(sel);
    if (!el) return;
    el.innerHTML = rows.map(([l, v]) => `
      <div class="of-review-row">
        <span class="of-review-row__label">${esc(l)}</span>
        <span class="of-review-row__value">${esc(v)}</span>
      </div>`).join('');
  }

  /* ============================================================
     PAYLOAD + SUBMIT
     ============================================================ */
  function buildOrderPayload() {
    const utm = getUtmParams();
    const att = getAttribution();
    const role = roleDropdown.getValue();
    const isS = SARPANCH_VALUES.includes(role);
    const finalPosition = role === 'Other' ? $('#otherDesignation').value.trim() : role;
    const p = partyDropdown ? partyDropdown.getValue() : '';
    return {
      name: $('#name').value.trim(),
      position: finalPosition,
      party: isS ? '' : (p === 'Other' ? 'Other' : p),
      otherParty: isS ? '' : (p === 'Other' ? $('#otherParty').value.trim() : ''),
      mobile: $('#mobile').value.trim(),
      area: $('#area').value.trim(),
      gramPanchayat: isS ? $('#gramPanchayat').value.trim() : '',
      state: STATE_CONFIG[state.stateKey] ? STATE_CONFIG[state.stateKey].label : '',
      songStyle: state.musicStyle.join(', '),
      songFocus: state.songFocus.join(', '),
      songPurpose: state.songPurpose.join(', '),
      otherPurpose: $('#otherPurpose').value.trim(),
      specialMessage: $('#specialMessage').value.trim(),
      interfaceLanguage: currentLang,
      utmSource: att.utm_source || utm.utmSource || '',
      utmMedium: att.utm_medium || utm.utmMedium || '',
      utmCampaign: att.utm_campaign || utm.utmCampaign || '',
      utmContent: att.utm_content || utm.utmContent || '',
      utmTerm: att.utm_term || utm.utmTerm || '',
      fbclid: att.fbclid || ''
    };
  }

  async function submitToBackend(payload) {
    if (!CUSTOM_SONG_API_URL || CUSTOM_SONG_API_URL.indexOf('PASTE_') === 0) {
      throw Object.assign(new Error('Backend URL not configured'), { code: 'NO_API_URL' });
    }
    const res = await fetch(CUSTOM_SONG_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'createOrder', data: payload })
    });
    if (!res.ok) throw Object.assign(new Error('HTTP ' + res.status), { code: 'HTTP_ERROR' });
    let json; try { json = await res.json(); } catch(_) { throw Object.assign(new Error('Invalid response'), { code: 'BAD_JSON' }); }
    if (!json.success) {
      const m = (json.error && json.error.message) || 'Order failed';
      const c = (json.error && json.error.code) || 'BACKEND_ERROR';
      throw Object.assign(new Error(m), { code: c, backendMessage: m });
    }
    return json;
  }

  const submitBtn = $('#submitBtn');
  const submitBtnText = $('#submitBtnText');
  const submitBtnIcon = $('#submitBtnIcon');
  const submitBtnSpinner = $('#submitBtnSpinner');
  let isSubmitting = false;

  function setLoading(l) {
    isSubmitting = l;
    if (!submitBtn) return;
    submitBtn.disabled = l;
    if (l) {
      submitBtnText.textContent = t('loadingText');
      submitBtnIcon.style.display = 'none';
      submitBtnSpinner.style.display = 'inline-block';
    } else {
      submitBtnText.textContent = t('submitBtn');
      submitBtnIcon.style.display = 'inline-block';
      submitBtnSpinner.style.display = 'none';
    }
  }

  function showNetworkAlert(msg) {
    const a = $('#ofNetworkAlert'); const tx = $('#ofNetworkAlertText');
    if (tx) tx.textContent = msg;
    if (a) a.classList.add('is-visible');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function hideNetworkAlert() { const a = $('#ofNetworkAlert'); if (a) a.classList.remove('is-visible'); }

  var formStartFired = false;
  var formSubmitted = false;

  function initFormSubmit() {
    const form = $('#orderForm');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (isSubmitting) return;
      hideNetworkAlert();

      const s1 = validateStep(1);
      const s2 = validateStep(2);
      const c1 = $('#consent1').checked;
      const c2 = $('#consent2').checked;
      if (!c1 || !c2) { showConsentError(); scrollToField($('#consent1')); return; } else clearConsentError();
      if (!s1) { goToStep(1); return; }
      if (!s2) { goToStep(2); return; }

      setLoading(true);
      track('begin_checkout', { value: OFFER_PRICE, currency: 'INR', items: [{ item_id: 'CUSTOM_SONG_999', item_name: 'Custom Professional Song', price: OFFER_PRICE, quantity: 1 }] });

      const payload = buildOrderPayload();
      try {
        const json = await submitToBackend(payload);
        formSubmitted = true;
        try { sessionStorage.setItem('ig_form_submitted', '1'); } catch(_) {}
        track('form_submit', { value: OFFER_PRICE, currency: 'INR', items: [{ item_id: 'CUSTOM_SONG_999', item_name: 'Custom Professional Song', price: OFFER_PRICE, quantity: 1 }] });
        const forStorage = Object.assign({}, payload, { orderId: json.orderId, amount: OFFER_PRICE, currency: 'INR', product: 'Custom Professional Song' });
        try { sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(forStorage)); } catch(_) {}
        window.location.href = CHECKOUT_URL + '?order=' + encodeURIComponent(json.orderId);
      } catch (err) {
        setLoading(false);
        const map = {
          INVALID_NAME: 'errName', INVALID_POSITION: 'errPosition', INVALID_MOBILE: 'errMobile',
          MISSING_GRAM_PANCHAYAT: 'errGram', INVALID_SONG_FOCUS: 'errFocus', INVALID_SONG_STYLE: 'errStyle'
        };
        let msg = t('networkError');
        if (err.code === 'NO_API_URL') msg = 'Backend not configured.';
        else if (map[err.code]) msg = t(map[err.code]);
        else if (err.code === 'HTTP_ERROR' || err.code === 'BAD_JSON') msg = t('networkError');
        else if (err.backendMessage) msg = err.backendMessage;
        showNetworkAlert(msg);
      }
    });
  }

  /* ============================================================
     RESTORE
     ============================================================ */
  function restoreFromSessionStorage() {
    try {
      const raw = sessionStorage.getItem(ORDER_STORAGE_KEY);
      if (!raw) return;
      const s = JSON.parse(raw);
      if (!s) return;
      if (s.state) {
        const key = Object.keys(STATE_CONFIG).find(k => STATE_CONFIG[k].label === s.state);
        if (key) { stateDropdown.select(key); }
      }
      if (s.name) $('#name').value = s.name;
      if (s.mobile) $('#mobile').value = s.mobile;
      if (s.area) $('#area').value = s.area;
      if (s.specialMessage) { $('#specialMessage').value = s.specialMessage; $('#charCount').textContent = s.specialMessage.length; }
      if (s.position) {
        roleDropdown.select(s.position);
        if (s.position === 'Other' && s.otherDesignation) $('#otherDesignation').value = s.otherDesignation;
        if (SARPANCH_VALUES.includes(s.position) && s.gramPanchayat) $('#gramPanchayat').value = s.gramPanchayat;
        else if (s.party) { partyDropdown.select(s.party); if (s.otherParty) $('#otherParty').value = s.otherParty; }
      }
      if (s.songStyle) {
        state.musicStyle = String(s.songStyle).split(',').map(x => x.trim()).filter(Boolean);
        renderMusicStyles();
      }
      if (s.songFocus) {
        state.songFocus = String(s.songFocus).split(',').map(x => x.trim()).filter(Boolean);
        renderSongFocus();
      }
      if (s.songPurpose) {
        state.songPurpose = String(s.songPurpose).split(',').map(x => x.trim()).filter(Boolean);
        renderSongPurpose();
      }
    } catch(_) {}
  }

  /* ============================================================
     INIT
     ============================================================ */
  function initDropdowns() {
    // state dropdown
    const stateItems = Object.keys(STATE_CONFIG).map(k => ({ value: k, label: STATE_CONFIG[k].label }));
    stateDropdown = new SearchableDropdown({
      triggerId: 'state-trigger', triggerTextId: 'state-trigger-text',
      searchId: 'state-search', listId: 'state-list',
      dropdownId: 'state-dropdown', hiddenId: 'state',
      items: stateItems, placeholder: t('statePlaceholder'),
      onChange: handleStateChange
    });
    roleDropdown = new SearchableDropdown({
      triggerId: 'role-trigger', triggerTextId: 'role-trigger-text',
      searchId: 'role-search', listId: 'role-list',
      dropdownId: 'role-dropdown', hiddenId: 'role',
      items: [], placeholder: t('positionPlaceholder'),
      onChange: handleRoleChange
    });
    partyDropdown = new SearchableDropdown({
      triggerId: 'party-trigger', triggerTextId: 'party-trigger-text',
      searchId: 'party-search', listId: 'party-list',
      dropdownId: 'party-dropdown', hiddenId: 'party',
      items: [], placeholder: t('partyPlaceholder'),
      onChange: handlePartyChange
    });
    renderPositions();
    renderParties();
  }

  function initCharCounter() {
    const tEl = $('#specialMessage'); const c = $('#charCount');
    if (!tEl || !c) return;
    tEl.addEventListener('input', () => { c.textContent = tEl.value.length; });
  }

  function initMobileInput() {
    const m = $('#mobile');
    if (!m) return;
    m.addEventListener('input', e => {
      e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
      if (e.target.value.length > 0) { e.target.classList.remove('is-error'); $('#mobile-error').classList.remove('is-visible'); }
    });
  }

  function initErrorClearers() {
    $('#name').addEventListener('input', () => clearError('name'));
    $('#gramPanchayat').addEventListener('input', () => clearError('gramPanchayat'));
    $('#otherDesignation').addEventListener('input', () => clearError('otherDesignation'));
    $('#otherParty').addEventListener('input', () => clearError('otherParty'));
    $('#mobile').addEventListener('input', () => clearError('mobile'));
    $('#consent1').addEventListener('change', () => { if ($('#consent1').checked && $('#consent2').checked) clearConsentError(); });
    $('#consent2').addEventListener('change', () => { if ($('#consent1').checked && $('#consent2').checked) clearConsentError(); });
  }

  function initLangSwitch() {
    $$('.of-lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const l = btn.getAttribute('data-lang');
        if (!l) return;
        state.regionLangSet = true;
        applyLanguage(l);
      });
    });
  }

  function initStickyCta() {
    const btn = $('#ofStickyCtaBtn');
    if (btn) btn.addEventListener('click', () => {
      const target = $('#submitBtn');
      if (target) {
        const y = target.getBoundingClientRect().top + window.pageYOffset - 20;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        target.focus({ preventScroll: true });
      }
    });
    // hide sticky when at step 3 bottom? Keep simple; hide on resize to desktop
    window.addEventListener('resize', () => {
      if (currentStep === 3) showStickyCta(true);
    });
  }

  function wireStepButtons() {
    $$('[data-next]').forEach(btn => btn.addEventListener('click', () => {
      const next = Number(btn.getAttribute('data-next'));
      if (validateStep(currentStep)) goToStep(next);
    }));
    $$('[data-back]').forEach(btn => btn.addEventListener('click', () => goToStep(Number(btn.getAttribute('data-back')))));
    $$('[data-goto]').forEach(btn => btn.addEventListener('click', () => goToStep(Number(btn.getAttribute('data-goto')))));
  }

  function initFormTracking() {
    function onFirstInteraction() {
      if (formStartFired) return;
      formStartFired = true;
      track('form_start', { value: OFFER_PRICE, currency: 'INR' });
      document.removeEventListener('input', onFirstInteraction, true);
      document.removeEventListener('change', onFirstInteraction, true);
    }
    document.addEventListener('input', onFirstInteraction, true);
    document.addEventListener('change', onFirstInteraction, true);
    window.addEventListener('beforeunload', function() {
      if (!formStartFired || formSubmitted) return;
      track('form_abandon', { last_step: currentStep });
    });
  }

  function init() {
    track('view_item', { value: OFFER_PRICE, currency: 'INR', items: [{ item_id: 'CUSTOM_SONG_999', item_name: 'Custom Professional Song', price: OFFER_PRICE, quantity: 1 }] });
    track('form_view', { value: OFFER_PRICE, currency: 'INR' });

    initDropdowns();
    initLangSwitch();
    initCharCounter();
    initMobileInput();
    initErrorClearers();
    initFormSubmit();
    initFormTracking();
    initStickyCta();
    wireStepButtons();

    // default UI language = Hindi until state is chosen
    applyLanguage('hi');
    restoreFromSessionStorage();
    goToStep(1);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
