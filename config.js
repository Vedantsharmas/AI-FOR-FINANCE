// config.js - Configuration for AntiGravity AI (Groq & ElevenLabs)

const CONFIG = {
    // Groq API Key (free tier — very fast inference)
    API_KEY: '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',

    // Groq API Endpoint (OpenAI-compatible)
    API_URL: 'https://api.groq.com/openai/v1/chat/completions',

    // Model — llama-3.1-8b-instant is ultra-fast, perfect for real-time voice
    MODEL: 'llama-3.1-8b-instant',

    // ElevenLabs Premium Voice Config
    ELEVENLABS_API_KEY: 'sk_3b36dc4af97edd50755f4c9d06a10e701b2b3f1baeba3bb8',
    ELEVENLABS_VOICE_ID: 'JBFqnCBsd6RMkjVDRZzb', // Premium conversational voice ID (Rachel/Adam)
    ELEVENLABS_MODEL_ID: 'eleven_multilingual_v2', // Best for multilingual speaking (Hindi, Punjabi, English, etc.)

    // Finance topic keywords
    FINANCE_KEYWORDS: [
        'finance', 'investment', 'money', 'stock', 'crypto', 'tax', 'loan',
        'insurance', 'sip', 'mutual fund', 'bank', 'trading', 'budget',
        'portfolio', 'wealth', 'savings', 'interest', 'dividend', 'market',
        'equity', 'bond', 'commodity', 'derivative', 'inflation', 'gdp',
        'economy', 'startup', 'debt', 'credit', 'debit', 'wallet', 'payment',
        'revenue', 'profit', 'loss', 'accounting', 'fintech', 'pension',
        'mortgage', 'asset', 'liability', 'capital', 'broker', 'etf', 'nifty',
        'sensex', 'bitcoin', 'ethereum', 'dividend', 'yield', 'bull', 'bear',
        'save', 'spend', 'cost', 'bill', 'salary', 'income', 'earn', 'gold',
        'silver', 'property', 'real estate', 'fd', 'rd', 'cash', 'coin', 'price',
        
        // Generic question helpers (to ensure spelling and STT phonetic variations never block valid questions)
        'what', 'how', 'why', 'explain', 'tell', 'define', 'understand', 'learn', 'guide', 'help', 'is', 'are', 'can', 'should', 'would', 'where',
        'क्या', 'कैसे', 'क्यों', 'बताओ', 'समझाओ', 'ਕੀ', 'ਕਿਵੇਂ', 'ਕਿਉਂ', 'ਦੱਸੋ', 'ਸਮਝਾਓ', 'ਕੀ ਹੈ', 'ਕੀਹੈ', 'ਵਟ', 'ਇਸ', 'ਹੋਉ', 'ਦਸੋ', 'ਸ਼ੇਅਰ',
        'কী', 'কিভাবে', 'কেন', 'বলুন', 'বুঝিয়ে', 'कसे', 'का', 'सांगा', 'என்ன', 'எப்படி', 'ஏன்', 'சொல்லுங்கள்',
        'ఏమిటి', 'ఎలా', 'ఎందుకు', 'చెప్పండి', 'ಏನು', 'ಹೇಗೆ', 'ಯಾಕೆ', 'ಹೇಳಿ', 'എന്താണ്', 'എങ്ങനെ', 'എന്തുകൊണ്ട്', 'പറയൂ',
        'کیا', 'کیسے', 'کیوں', 'بتائیں', 'qué', 'cómo', 'por qué', 'explicar', 'dime', 'qu\'est', 'comment', 'pourquoi',
        'was', 'wie', 'warum', 'cosa', 'come', 'perché', 'o que', 'como', 'что', 'как', 'почему', '什么', '怎么', '为什么',
        '何', 'どうして', 'なぜ', '무엇', '어떻게', '왜', 'ماذا', 'كيف', 'لماذا', 'nedir', 'nasıl', 'neden',
        
        // Common Indian terms (Hindi/Punjabi/Gujarati phonetics & scripts & spelling variants)
        'paisa', 'rupay', 'bank', 'khata', 'nivesh', 'byaj', 'karz', 'beema',
        'punji', 'labh', 'hani', 'bachat', 'kharch', 'kisht', 'loan', 'tax',
        'ਪੈਸਾ', 'ਬੈਂਕ', 'ਨਿਵੇਸ਼', 'ਬਚਤ', 'ਕਰਜ਼ਾ', 'ਬੀਮਾ', 'ਖ਼ਰਚ', 'ਕਿਸ਼ਤ', 'ਲਾਭ', 'ਟੈਕਸ', 'ਸ਼ੇਅਰ', 'ਸਟਾਕ', 'ਮਾਰਕੀਟ', 'ਬਾਜ਼ਾਰ', 'ਫੰਡ', 'ਬਜਟ', 'ਬਿਆਜ', 'ਸੋਨਾ', 'ਜਾਇਦਾਦ', 'ਤਨਖਾਹ', 'ਕੀਮਤ', 'ਕਾਰਡ',
        'ਸਟੋਕ', 'ਸਟੌਕ', 'ਸਟਾਕ', 'ਮਾਰਕਿਟ', 'ਮਾਰਕੇਟ', 'ਬਾਜਾਰ', 'ਬਜ਼ਾਰ', 'ਸੇਅਰ', 'ਲੋਨ', 'ਲੌਨ', 'ਟੇਕਸ', 'ਬੈੰਕ', 'ਬੇੰਕ', 'ਮਨੀ',
        'पैसा', 'बैंक', 'निवेश', 'बचत', 'कर्ज', 'बीма', 'खर्च', 'किस्त', 'लाभ', 'टैक्स', 'कर', 'शेयर', 'स्टॉक', 'मार्केट', 'बाजार', 'बाज़ार', 'म्यूचुअल', 'फंड', 'एसआईपी', 'लोन', 'ब्याज', 'बजट', 'फाइनेंस', 'कमाई', 'क्रिप्टो', 'गोल्ड', 'सोना', 'प्रॉपर्टी', 'जायदाद', 'सैलरी', 'वेतन', 'पगार', 'दाम', 'कीमत', 'मूल्य', 'खर्चा', 'इनकम', 'अकाउंट', 'खाता', 'बिल', 'क्रेडिट', 'डेबिट', 'कार्ड', 'ट्रेडिंग', 'नुकसान', 'घाटा', 'फायदा', 'मुनाफा', 'मुनाफ़ा', 'पेंशन', 'अमीर', 'गरीब',
        'मार्केट', 'मार्किस', 'मार्किट', 'मारकेट', 'मार्कैट', 'शेर', 'सेर', 'स्टोक', 'एसआइपी', 'म्युचुअल', 'म्युचूअल',
        
        // Bengali (bn-IN)
        'টাকা', 'অর্থ', 'সম্পদ', 'বিনিয়োগ', 'সঞ্চয়', 'কর', 'ট্যাক্স', 'শেয়ার', 'স্টক', 'বাজার', 'মার্কেট', 'ব্যাংক', 'ঋণ', 'লোন', 'ফান্ড', 'এসআইপি', 'সোনা', 'সম্পত্তি', 'বেতন', 'দাম', 'মূল্য', 'খরच', 'উপার্জন', 'আয়', 'অ্যাকাউন্ট', 'খাতা', 'বিল', 'ক্রেডিট', 'দেবিট', 'কার্ড', 'ট্রেডিং', 'ক্ষতি', 'লাভ', 'বীমা', 'পেনশন', 'অর্থনীতি', 'ধনী', 'দরিদ্র',
        // Marathi (mr-IN)
        'पैसा', 'पैसे', 'संपत्ती', 'गुंतवणूक', 'बचत', 'कर', 'टॅक्स', 'शेअर', 'स्टॉक', 'बाजार', 'मार्केट', 'बँक', 'कर्ज', 'लोन', 'एसआयपी', 'सोने', 'मालमत्ता', 'पगार', 'वेतन', 'किंमत', 'मूल्य', 'खर्च', 'उत्पन्न', 'कमाई', 'खाते', 'बिल', 'क्रेडिट', 'डेबिट', 'कार्ड', 'ट्रेडिंग', 'नुकसान', 'नफा', 'फायदा', 'विमा', 'पेन्शन', 'श्रीमंत', 'गरीब',
        // Tamil (ta-IN)
        'பணம்', 'செல்வம்', 'முதலீடு', 'சேமிப்பு', 'வரி', 'டாக்ஸ்', 'பங்கு', 'பங்குச்சந்தை', 'சந்தை', 'ஸ்டாக்', 'மார்க்கெட்', 'வங்கி', 'கடன்', 'பண்ட்', 'எஸ்ஐபி', 'தங்கம்', 'சொத்து', 'சம்பளம்', 'விலை', 'மதிப்பு', 'செலவு', 'வருமானம்', 'சம்பாத்தியம்', 'கணக்கு', 'பில்', 'கிரெடிட்', 'டெபிட்', 'கார்டு', 'டிரேடிங்', 'நஷ்டம்', 'லாபம்', 'காப்பீடு', 'ஓய்வூதியம்', 'பணக்காரன்', 'ஏழை',
        // Telugu (te-IN)
        'డబ్బు', 'ధనం', 'పెట్టుబడి', 'పొదుపు', 'பన్ను', 'టాక్స్', 'షేర్', 'స్టాक', 'మార్కెట్', 'బ్యాంకు', 'రుణం', 'ఎస్ఐపి', 'బంగారం', 'ఆస్తి', 'జీతం', 'ధర', 'విలువ', 'ఖర్చు', 'ఆదాయం', 'సంపాదన', 'ఖాతా', 'బిల్లు', 'క్రెడిట్', 'డెబిట్', 'కార్డు', 'ట్రేడింగ్', 'നഷ്ടം', 'ਲਾభం', 'భీమా', 'పెన్షన్', 'ధని', 'పేద',
        // Kannada (kn-IN)
        'ಹಣ', 'ದುಡ್ಡು', 'ಹೂಡಿಕೆ', 'ಉಳಿತಾಯ', 'ತೆರಿಗೆ', 'ಟ್ಯಾಕ್ಸ್', 'ಷೇರು', 'ಸ್ಟಾಕ್', 'ಮಾರುಕಟ್ಟೆ', 'ಮಾರ್ಕೆಟ್', 'ಬ್ಯಾಂಕ್', 'ಸಾಲ', 'ಎಸ್‌ಐಪಿ', 'ಚಿನ್ನ', 'ಆಸ್ತಿ', 'ಸಂಬಳ', 'ಬೆಲೆ', 'ಮೌಲ್ಯ', 'ಖर्चು', 'ಆದಾಯ', 'ಗಳಿಕೆ', 'ಖಾತೆ', 'ಬಿಲ್ಲು', 'ಕ್ರೆዲಟ್', 'ಡೆಬಿಟ್', 'ಕಾರ್ಡ್', 'ಟ್ರೇಡಿಂಗ್', 'ನಷ್ಟ', 'ಲಾಭ', 'ವಿಮೆ', 'ಪಿಂಚಣಿ', 'ಶ್ರೀಮಂತ', 'ಬಡವ',
        // Malayalam (ml-IN)
        'പണം', 'കാശു', 'നിക്ഷേപം', 'സമ്പാദ്യം', 'നികുതി', 'ടാക്സ്', 'ഓഹരി', 'സ്റ്റോക്ക്', 'മാർക്കറ്റ്', 'ചന്ത', 'ബാങ്ക്', 'വായ്പ', 'എസ്ഐപി', 'സ്വർണ്ണവും', 'സ്വത്ത്', 'ശമ്പളം', 'വില', 'മൂല്യം', 'ചിലവ്', 'വരുമാനം', 'അക്കൗണ്ട്', 'ബിൽ', 'ക്രെഡിറ്റ്', 'ഡെബിറ്റ്', 'കാർഡ്', 'ട്രേഡിംഗ്', 'നഷ്ടം', 'ലാഭം', 'ഇൻഷുറൻസ്', 'പെൻഷൻ', 'പണക്കാരൻ', 'പാവപ്പെട്ടവൻ',
        // Urdu (ur-IN)
        'پیسہ', 'رقم', 'دولت', 'سرمایہ کاری', 'بچت', 'ٹیکس', 'محصول', 'شیئر', 'اسٹاک', 'مارکیٹ', 'بازار', 'بینک', 'قرض', 'ایس آئی پی', 'سونا', 'جائیداد', 'تنخواہ', 'قیمت', 'خرچ', 'آمدنی', 'کمائی', 'اکاؤنٹ', 'بل', 'کریڈٹ', 'ڈیبٹ', 'کارڈ', 'ٹریڈنگ', 'نقصان', 'فائدہ', 'منافع', 'بیمہ', 'پینشن', 'امیر', 'غریب',

        // European & Other Languages
        // Spanish (es-ES)
        'dinero', 'riqueza', 'fondos', 'plata', 'inversión', 'inversiones', 'ahorro', 'impuesto', 'impuestos', 'tasa', 'acción', 'acciones', 'bolsa', 'mercado', 'banco', 'préstamo', 'crédito', 'oro', 'salario', 'sueldo', 'precio', 'costo', 'gastar', 'ganar', 'ganancia', 'pérdida', 'factura', 'tarjeta', 'seguro', 'pensión', 'rico', 'pobre',
        // French (fr-FR)
        'argent', 'richesse', 'fonds', 'investissement', 'épargne', 'impôt', 'impôts', 'taxe', 'action', 'actions', 'bourse', 'marché', 'banque', 'prêt', 'crédit', 'or', 'salaire', 'prix', 'coût', 'dépenser', 'gagner', 'profit', 'perte', 'facture', 'carte', 'assurance', 'pension', 'riche', 'pauvre',
        // German (de-DE)
        'geld', 'vermögen', 'finanzen', 'investition', 'anlage', 'sparen', 'steuer', 'steuern', 'aktie', 'aktien', 'börse', 'markt', 'kredit', 'darlehen', 'gold', 'gehalt', 'lohn', 'preis', 'kosten', 'ausgeben', 'verdienen', 'profit', 'verlust', 'rechnung', 'karte', 'versicherung', 'rente', 'reich', 'arm',
        // Italian (it-IT)
        'soldi', 'danaro', 'finanza', 'investimento', 'risparmio', 'tassa', 'tasse', 'imposta', 'azione', 'azioni', 'borsa', 'mercato', 'banca', 'prestito', 'credito', 'oro', 'salario', 'stipendio', 'prezzo', 'costo', 'spendere', 'guadagnare', 'profitto', 'perdita', 'fattura', 'carta', 'assicurazione', 'pensione', 'ricco', 'povero',
        // Portuguese (pt-PT)
        'dinheiro', 'poupança', 'imposto', 'impostos', 'taxa', 'ação', 'ações', 'bolsa', 'mercado', 'banco', 'empréstimo', 'crédito', 'ouro', 'salário', 'preço', 'custo', 'gastar', 'ganhar', 'lucro', 'perda', 'fatura', 'cartão', 'seguro', 'pensão', 'rico', 'pobre',
        // Russian (ru-RU)
        'деньги', 'валюта', 'финансы', 'инвестиции', 'вклад', 'сбережения', 'налог', 'налоги', 'пошлина', 'акция', 'акции', 'биржа', 'рынок', 'банк', 'кредит', 'займ', 'фонд', 'фонды', 'сип', 'золото', 'зарплата', 'цена', 'стоимость', 'тратить', 'зарабатывать', 'прибыль', 'убыток', 'дебет', 'счет', 'карта', 'страховка', 'пенсия', 'богатый', 'бедный',
        // Chinese (zh-CN)
        '钱', '资金', '财富', '金融', '投资', '理财', '储蓄', '存款', '税', '税收', '纳税', '股票', '股份', '股市', '市场', '银行', '贷款', '借款', '基金', '定投', '金', '黄金', '工资', '薪水', '价格', '费用', '花钱', '赚钱', '利润', '亏损', '信用', '借记', '账单', '卡', '保险', '养老金', '富', '穷',
        // Japanese (ja-JP)
        'お金', '資金', '金融', '投資', '貯金', '資産', '税金', '税', '株', '株式', '市場', '取引', '銀行', 'ローン', '融資', '投信', '投資信託', '基金', '金', 'ゴールド', '給料', '価格', '値段', '費用', '支出', '稼ぐ', '利益', '損失', 'クレジット', 'デビット', '請求書', 'カード', '保険', '年金', '富裕', '貧困',
        // Korean (ko-KR)
        '돈', '자금', '금융', '투자', '저축', '예금', '세금', '주식', '증시', '시장', '은행', '대출', '융자', '펀드', '기금', '금', '골드', '월급', '가격', '비용', '지출', '벌다', '이익', '손실', '신용', '체크', '청구서', '카드', '보험', '연금', '부자', '가난',
        // Arabic (ar-SA)
        'مال', 'أموال', 'نقود', 'تمويل', 'استثمار', 'ادخار', 'توفير', 'ضريبة', 'ضرائب', 'رسوم', 'سهم', 'أسهم', 'بورصة', 'سوق', 'بنك', 'مصرف', 'قرض', 'صندوق', 'صناديق', 'ذهب', 'راتب', 'سعر', 'تكلفة', 'صرف', 'ربح', 'خسارة', 'ائتمان', 'بطاقة', 'فاتورة', 'تأمين', 'معاش', 'غني', 'فقير',
        // Turkish (tr-TR)
        'para', 'servet', 'yatırım', 'birikim', 'tasarruf', 'vergi', 'vergiler', 'hisse', 'borsa', 'piyasa', 'banka', 'kredi', 'borç', 'fon', 'fonlar', 'altın', 'maaş', 'fiyat', 'maliyet', 'harcamak', 'kazanmak', 'kâr', 'zarar', 'debit', 'fatura', 'kart', 'sigorta', 'emeklilik', 'zengin', 'fakir'
    ]
};

export default CONFIG;
