/**
 * AntiGravity AI - Hardened Production Finance Voice Assistant
 * Groq API (llama-3.1-8b-instant) + Web Speech API
 */

import CONFIG from './config.js';

const GREETINGS = {
    'en-IN': "Hello! I am AntiGravity AI, your personal finance assistant. How can I help you with your investments, banking, or money today?",
    'en-US': "Hello! I am AntiGravity AI, your personal finance assistant. How can I help you with your investments, banking, or money today?",
    'hi-IN': "नमस्ते! मैं एंटीग्रेविटी एआई हूँ, आपका पर्सनल फाइनेंस असिस्टेंट। आज मैं आपके निवेश, बैंकिंग या पैसों से जुड़े सवालों में क्या मदद कर सकता हूँ?",
    'bn-IN': "নমস্কার! আমি অ্যান্টিগ্র্যাভিটি এআই, আপনার ব্যক্তিগত ফিন্যান্স অ্যাসিস্ট্যান্ট। আজ আমি আপনার বিনিয়োগ, ব্যাংকিং বা অর্থ সংক্রান্ত বিষয়ে কীভাবে সাহায্য করতে পারি?",
    'mr-IN': "नमस्कार! मी अँटीग्रॅव्हिटी एआय आहे, तुमचा वैयक्तिक फायनान्स असिस्टंट. आज मी तुम्हाला गुंतवणूक, बँकिंग किंवा पैशांच्या बाबतीत कशी मदत करू शकतो?",
    'ta-IN': "வணக்கம்! நான் ஆண்டிகிராவிட்டி ஏআই, உங்கள் தனிப்பட்ட நிதி உதவியாளர். இன்று உங்கள் முதலீடு, வங்கி அல்லது பணம் தொடர்பான விஷயங்களில் நான் எவ்வாறு உதவ முடியும்?",
    'te-IN': "నమస్తే! నేను యాంటీగ్రావిటీ ఏఐ, మీ వ్యక్తిగత ఫైనాన్స్ అసిస్టెంట్. ఈరోజు మీ పెట్టుబడి, బ్యాంకింగ్ లేదా డబ్బుకు సంబంధించిన విషయాలలో నేను మీకు ఎలా సహాయపడగలను?",
    'kn-IN': "ನಮಸ್ತೆ! ನಾನು ಆಂಟಿಗ್ರಾವಿಟಿ ಎಐ, ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಫೈನಾನ್ಸ್ ಅಸಿಸ್ಟೆಂಟ್. ಇಂದು ನಿಮ್ಮ ಹೂಡಿಕೆ, ಬ್ಯಾಂಕಿಂಗ್ ಅಥವಾ ಹಣದ ವಿಷಯದಲ್ಲಿ ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
    'ml-IN': "നമസ്കാരം! ഞാൻ ആന്റിഗ്രാവിറ്റി എഐ, നിങ്ങളുടെ വ്യക്തിഗത ഫിനാൻസ് അസിസ്റ്റന്റ്. ഇന്ന് നിങ്ങളുടെ നിക്ഷേപം, ബാങ്കിംഗ് അല്ലെങ്കിൽ പണം എന്നിവയുമായി ബന്ധപ്പെട്ട് എനിക്ക് എങ്ങനെ സഹായിക്കാനാകും?",
    'pa-IN': "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਐਂਟੀਗ੍ਰੈਵਿਟੀ ਏਆਈ ਹਾਂ, ਤੁਹਾਡਾ ਨਿੱਜੀ ਵਿੱਤ ਸਹਾਇਕ। ਅੱਜ ਮੈਂ ਤੁਹਾਡੇ ਨਿਵੇਸ਼, ਬੈਂਕਿੰਗ ਜਾਂ ਪੈਸਿਆਂ ਬਾਰੇ ਕੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?",
    'ur-IN': "السلام علیکم! میں اینٹی گریوٹی اے آئی ہوں، آپ کا ذاتی فنانس اسسٹنٹ۔ آج میں آپ کے سرمایہ کاری، بینکنگ یا پیسوں کے معاملات میں کیا مدد کر سکتا ہوں؟",
    'es-ES': "¡Hola! Soy AntiGravity AI, tu asistente financiero personal. ¿Cómo te puedo ayudar hoy con tus inversiones, banca o dinero?",
    'fr-FR': "Bonjour ! Je suis AntiGravity AI, votre assistant financier personnel. Comment puis-je vous aider aujourd'hui avec vos investissements, votre banque ou votre argent ?",
    'de-DE': "Hallo! Ich bin AntiGravity AI, Ihr persönlicher Finanzassistent. Wie kann ich Ihnen heute bei Ihren Investitionen, Bankgeschäften oder Finanzen helfen?",
    'it-IT': "Ciao! Sono AntiGravity AI, il tuo assistente finanziario personale. Come posso aiutarti oggi con i tuoi investimenti, banca o denaro?",
    'pt-PT': "Olá! Sou o AntiGravity AI, o seu assistente financeiro pessoal. Como posso ajudá-lo hoje com os seus investimentos, banca ou dinheiro?",
    'ru-RU': "Здравствуйте! Я AntiGravity AI, ваш личный финансовый помощник. Чем я могу помочь вам сегодня с вашими инвестициями, банковскими операциями или деньгами?",
    'zh-CN': "您好！我是 AntiGravity AI，您的个人财务助手。今天我能在您的投资、银行或资金方面提供什么帮助？",
    'ja-JP': "こんにちは！私はAntiGravity AI、あなたのパーソナル・ファイナンス・アシスタントです。今日はあなたの投資、銀行、またはお金に関してどのようなお手伝いができますか？",
    'ko-KR': "안녕하세요! 저는 개인 금융 비서인 AntiGravity AI입니다. 오늘 투자, 안내 업무 또는 자금과 관련하여 어떻게 도와드릴까요?",
    'ar-SA': "مرحباً! أنا AntiGravity AI، مساعدك المالي الشخصي. كيف يمكنني مساعدتك اليوم في استثماراتك، أو الخدمات المصرفية، أو شؤونك المالية؟",
    'tr-TR': "Merhaba! Ben AntiGravity AI, kişisel finans asistanınız. Bugün yatırımlarınız, bankacılık işlemleriniz veya paranız konusunda size nasıl yardımcı olabilirim?"
};

const SWITCH_GREETINGS = {
    'en-IN': "Okay, let's speak in English. How can I help you today?",
    'en-US': "Okay, let's speak in English. How can I help you today?",
    'hi-IN': "ठीक है, अब हम हिंदी में बात करेंगे। आज मैं आपकी क्या मदद कर सकता हूँ?",
    'bn-IN': "ঠিক আছে, চলুন বাংলায় কথা বলি। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
    'mr-IN': "ठीक आहे, आता आपण मराठीत बोलूया. आज मी तुम्हाला कशी मदत करू शकतो?",
    'ta-IN': "சரி, நாம் தமிழில் பேசலாம். இன்று நான் உங்களுக்கு எவ்வாறு உதவ முடியும்?",
    'te-IN': "సరే, మనం తెలుగులో మాట్లాడదాం. ఈరోజు నేను మీకు ఎలా సహాయపడగలను?",
    'kn-IN': "ಸರಿ, ನಾವು ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡೋಣ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
    'ml-IN': "ശരി, നമുക്ക് മലയാളത്തിൽ സംസാരിക്കാം. ഇന്ന് ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കണം?",
    'pa-IN': "ਠੀਕ ਹੈ, ਹੁਣ ਅਸੀਂ ਪੰਜਾਬੀ ਵਿੱਚ ਗੱਲ ਕਰਾਂਗੇ। ਅੱਜ ਮੈਂ ਤੁਹਾਡੀ ਕੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?",
    'ur-IN': "ٹھیک ہے، اب ہم اردو میں بات کریں گے۔ آج میں آپ کی کیا مدد کر سکتا ہوں؟",
    'es-ES': "De acuerdo, hablemos en español. ¿Cómo te puedo ayudar hoy?",
    'fr-FR': "D'accord, parlons en français. Comment puis-je vous aider aujourd'hui ?",
    'de-DE': "In Ordnung, sprechen wir Deutsch. Wie kann ich Ihnen heute helfen?",
    'it-IT': "Va bene, parliamo in italiano. Come posso aiutarti oggi?",
    'pt-PT': "Tudo bem, vamos falar em português. Como posso ajudá-lo hoje?",
    'ru-RU': "Хорошо, давайте говорить по-русски. Чем я могу помочь вам сегодня?",
    'zh-CN': "好的，我们用中文交流。今天我能为您做些什么？",
    'ja-JP': "わかりました、日本語で話しましょう。今日はどのようなご用件でしょうか？",
    'ko-KR': "좋습니다, 한국어로 대화해요. 오늘 어떤 도움이 필요하신가요?",
    'ar-SA': "حسناً، فلنتحدث باللغة العربية. كيف يمكنني مساعدتك اليوم؟",
    'tr-TR': "Tamam, Türkçe konuşalım. Bugün size nasıl yardımcı olabilirim?"
};

class AntiGravityAI {
    constructor() {
        // DOM refs
        this.orb = document.getElementById('orb');
        this.visualizer = document.getElementById('visualizer');
        this.overlay = document.getElementById('start-overlay');
        this.bars = document.querySelectorAll('.bar');
        this.langSelector = document.getElementById('lang-selector');
        this.transcriptBox = document.getElementById('transcript-text');
        this.listeningAs = document.getElementById('listening-as');
        this.stopBtn = document.getElementById('stop-btn');
        this.hintBox = document.getElementById('hint-text');

        // Status label (created dynamically)
        this.statusText = document.createElement('div');
        this.statusText.id = 'status-text';
        this.statusText.style.cssText = [
            'position:fixed', 'bottom:40px', 'left:50%',
            'transform:translateX(-50%)',
            'color:rgba(255,180,255,0.85)',
            'font-family:Inter,sans-serif', 'font-size:14px',
            'letter-spacing:1px', 'text-align:center',
            'pointer-events:none', 'transition:opacity 0.4s',
            'opacity:0', 'text-shadow:0 0 10px rgba(255,100,255,0.6)',
            'white-space:nowrap'
        ].join(';');
        document.getElementById('app').appendChild(this.statusText);

        // State flags
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.isListening = false;
        this.isSpeaking = false;
        this.isThinking = false;
        this.isRecognitionActive = false;
        this.isStartingRecognition = false;
        this.lastTranscript = '';
        this._currentUtterance = null;
        this.speakTimer = null;
        this.animFrameId = null;
        this.appStarted = false;
        this.isOnboarding = true; // Ask for language first

        // Hints
        this.hints = [
            "What is a Mutual Fund?",
            "Explain SIP in simple terms.",
            "How does the stock market work?",
            "What are the benefits of insurance?",
            "Should I invest in Crypto?",
            "How can I save on taxes?",
            "What is a good credit score?",
            "Difference between Equity and Debt."
        ];
        this.hintIndex = 0;

        // Default to hi-IN baseline for better Indian phonetic capture
        this.currentLanguage = this.langSelector ? this.langSelector.value : 'hi-IN';

        this._init();
    }

    /* ───────────────────────────── INIT ───────────────────────────── */

    _init() {
        if (this.overlay) {
            this.overlay.addEventListener('click', () => this._startApp());
        }
        if (this.orb) {
            this.orb.addEventListener('click', () => this._handleOrbClick());
        }
        if (this.langSelector) {
            this.langSelector.addEventListener('change', async (e) => {
                this.currentLanguage = e.target.value;
                console.log('[Lang Manual Switch]', this.currentLanguage);

                if (!this.appStarted) return;

                // Stop active speech and listening
                this._stopEverything();

                // Speak confirmation in newly selected language
                this.isThinking = true;
                this._setStatus('thinking');
                this.isOnboarding = false; // Manually selected, skip onboarding

                const confirmationMsg = SWITCH_GREETINGS[this.currentLanguage] || SWITCH_GREETINGS['en-IN'];
                if (this.transcriptBox) {
                    this.transcriptBox.textContent = confirmationMsg;
                }
                await this._speak(confirmationMsg);

                // Immediately start listening in the new language
                this.isThinking = false;
                this._startListening();
            });
        }
        if (this.synthesis) {
            this.synthesis.getVoices();
            this.synthesis.onvoiceschanged = () => this.synthesis.getVoices();
        }
        if (this.stopBtn) {
            this.stopBtn.addEventListener('click', () => this._stopEverything());
        }
        this._rotateHints();
    }

    /* ─────────────────────────── APP START ────────────────────────── */

    async _startApp() {
        if (this.appStarted) return;
        this.appStarted = true;
        if (this.overlay) this.overlay.style.display = 'none';

        this._startVisualizerLoop();

        // Initial Greeting in the selected language
        this.isThinking = true;
        this._setStatus('thinking');
        const greeting = GREETINGS[this.currentLanguage] || GREETINGS['en-IN'];
        if (this.transcriptBox) {
            this.transcriptBox.textContent = greeting;
        }
        await this._speak(greeting);
        this.isThinking = false;
        this._startListening();
    }

    /* ──────────────────────── ORB CLICK HANDLER ───────────────────── */

    _handleOrbClick() {
        if (!this.appStarted) return;
        
        // INTERRUPTION SUPPORT: Stop speech and immediately listen
        if (this.isSpeaking) {
            this._stopSpeaking();
            setTimeout(() => {
                this._startListening();
            }, 100);
            return;
        }
        
        if (this.isThinking) return;
        
        // TOGGLE SUPPORT: Stop listening if clicked while active
        if (this.isRecognitionActive || this.isStartingRecognition) {
            if (this.recognition) {
                try { this.recognition.abort(); } catch (_) {}
            }
            this.isStartingRecognition = false;
            this.isRecognitionActive = false;
            this._setStatus('idle');
            return;
        }
        
        this._startListening();
    }

    /* ──────────────────────── SPEECH RECOGNITION ──────────────────── */

    _startListening() {
        if (!this.recognition) {
            this._initSpeechRecognition();
        }
        if (this.recognition) {
            this.recognition.lang = this.currentLanguage;
            this._safeStart();
        }
    }

    _initSpeechRecognition() {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) {
            this._setStatus('error');
            this.statusText.textContent = '⚠️ Browser does not support Speech Recognition. Use Chrome.';
            return;
        }

        this.recognition = new SR();
        this.recognition.continuous = false;
        this.recognition.interimResults = true;

        this.recognition.onstart = () => {
            this.isStartingRecognition = false;
            this.isRecognitionActive = true;
            this._setStatus('listening');
        };

        this.recognition.onresult = (event) => {
            let interimTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                const result = event.results[i];
                const text = result[0].transcript;
                if (result.isFinal) this.lastTranscript = text.trim();
                else interimTranscript += text;
            }
            if (this.transcriptBox) this.transcriptBox.textContent = this.lastTranscript || interimTranscript || 'Listening...';
        };

        this.recognition.onerror = (event) => {
            this.isStartingRecognition = false;
            this.isRecognitionActive = false;
            console.warn('[SpeechRecognition Error]', event.error);
            if (event.error !== 'aborted') this._setStatus('idle');
        };

        this.recognition.onend = () => {
            this.isStartingRecognition = false;
            this.isRecognitionActive = false;
            const transcript = this.lastTranscript;
            this.lastTranscript = '';
            if (transcript && !this.isThinking && !this.isSpeaking) {
                this._handleUserSpeech(transcript);
            } else if (!this.isThinking && !this.isSpeaking) {
                this._setStatus('idle');
            }
        };
    }

    _safeStart() {
        if (!this.recognition || this.isRecognitionActive || this.isStartingRecognition) return;
        this.isStartingRecognition = true;
        this.lastTranscript = '';
        if (this.transcriptBox) this.transcriptBox.textContent = 'Listening...';
        if (this.listeningAs && this.langSelector) {
            const langName = this.langSelector.options[this.langSelector.selectedIndex].text;
            this.listeningAs.textContent = `(${langName})`;
        }
        try { 
            this.recognition.start(); 
        } catch (e) {
            console.error('[SpeechRecognition Start Fail]', e);
            this.isStartingRecognition = false;
            this._setStatus('idle');
        }
    }

    /* ────────────────────────── USER SPEECH HANDLER ───────────────── */

    async _handleUserSpeech(text) {
        if (this.isSpeaking) this._stopSpeaking();

        // 1. Dynamic language detection from user input
        const detectedLang = this._detectLanguageFromTranscript(text);
        if (detectedLang !== this.currentLanguage) {
            console.log('[Lang Switch]', detectedLang);
            this.currentLanguage = detectedLang;
            if (this.langSelector) this.langSelector.value = detectedLang;
        }

        // 2. Finance topic filter (skip during onboarding)
        if (!this.isOnboarding && !this._isFinanceRelated(text)) {
            this.isThinking = false;
            this._setStatus('idle');
            const refusal = this._getRefusalMessage();
            if (this.transcriptBox) this.transcriptBox.textContent = refusal;
            await this._speak(refusal);
            if (!this.isSpeaking && !this.isThinking) {
                this._startListening();
            }
            return;
        }

        this._setStatus('thinking');
        this.isThinking = true;

        try {
            const reply = await this._callGroq(text);
            this.isThinking = false;

            if (this.isOnboarding) {
                this.isOnboarding = false;
            }

            await this._speak(reply);
        } catch (err) {
            this.isThinking = false;
            this._setStatus('error');
            if (err.message === 'Unauthorized') {
                const errMsg = 'Invalid or expired Groq API key. Please check your config.js file.';
                if (this.transcriptBox) {
                    this.transcriptBox.textContent = errMsg;
                }
                this.statusText.textContent = '⚠️ API Key Error';
                await this._speak('Your API key is invalid or expired. Please update config dot js.');
            } else {
                await this._speak('Sorry, there was a connection issue.');
            }
        } finally {
            this.isThinking = false;
            if (!this.isSpeaking) this._setStatus('idle');
            
            // Hands-free voice flow: restart listening automatically upon successful speech completion!
            if (!this.isSpeaking && !this.isThinking && this.status !== 'error') {
                this._startListening();
            }
        }
    }

    _isFinanceRelated(text) {
        const lowerText = text.toLowerCase();
        return CONFIG.FINANCE_KEYWORDS.some(k => lowerText.includes(k.toLowerCase()));
    }

    _detectLanguageFromTranscript(text) {
        const scriptMap = [
            { regex: /[\u0900-\u097F]/, lang: 'hi-IN' },
            { regex: /[\u0980-\u09FF]/, lang: 'bn-IN' },
            { regex: /[\u0B80-\u0BFF]/, lang: 'ta-IN' },
            { regex: /[\u0C00-\u0C7F]/, lang: 'te-IN' },
            { regex: /[\u0C80-\u0CFF]/, lang: 'kn-IN' },
            { regex: /[\u0D00-\u0D7F]/, lang: 'ml-IN' },
            { regex: /[\u0A00-\u0A7F]/, lang: 'pa-IN' },
            { regex: /[\u0400-\u04FF]/, lang: 'ru-RU' },
            { regex: /[\u4e00-\u9fa5]/, lang: 'zh-CN' },
            { regex: /[\u3040-\u30ff\u4e00-\u9fff]/, lang: 'ja-JP' },
            { regex: /[\uac00-\ud7af]/, lang: 'ko-KR' }
        ];
        for (const item of scriptMap) {
            if (item.regex.test(text)) return item.lang;
        }

        // Match Arabic/Urdu script collision
        if (/[\u0600-\u06FF]/.test(text)) {
            return this.currentLanguage.startsWith('ur') ? 'ur-IN' : 'ar-SA';
        }

        // If it contains Latin letters, check if current language is a Latin-based language. If so, preserve it!
        if (/[a-zA-Z]/.test(text)) {
            const isLatinBased = ['en', 'es', 'fr', 'de', 'it', 'pt', 'tr'].some(prefix => this.currentLanguage.startsWith(prefix));
            if (isLatinBased) {
                return this.currentLanguage;
            }
            return 'en-IN';
        }
        return this.currentLanguage;
    }

    _getRefusalMessage() {
        const msgs = {
            'en-IN': "I am specialized in finance. Please ask me about banking, investments, or money.",
            'hi-IN': "मैं वित्त (finance) में विशेषज्ञ हूं। कृपया मुझसे बैंकिंग, निवेश या पैसों के बारे में पूछें।",
            'pa-IN': "ਮੈਂ ਵਿੱਤ (finance) ਵਿੱਚ ਮਾਹਿਰ ਹਾਂ। ਕਿਰਪਾ ਕਰਕੇ ਮੈਨੂੰ ਬੈਂਕਿੰਗ, ਨਿਵੇਸ਼ ਜਾਂ ਪੈਸੇ ਬਾਰੇ ਪੁੱਛੋ।"
        };
        return msgs[this.currentLanguage] || msgs['en-IN'];
    }

    _updateLanguageFromResponse(text) {
        if (!text) return;
        const scriptMap = [
            { regex: /[\u0900-\u097F]/, lang: 'hi-IN' },
            { regex: /[\u0980-\u09FF]/, lang: 'bn-IN' },
            { regex: /[\u0B80-\u0BFF]/, lang: 'ta-IN' },
            { regex: /[\u0C00-\u0C7F]/, lang: 'te-IN' },
            { regex: /[\u0C80-\u0CFF]/, lang: 'kn-IN' },
            { regex: /[\u0D00-\u0D7F]/, lang: 'ml-IN' },
            { regex: /[\u0A00-\u0A7F]/, lang: 'pa-IN' },
            { regex: /[\u0400-\u04FF]/, lang: 'ru-RU' },
            { regex: /[\u4e00-\u9fa5]/, lang: 'zh-CN' },
            { regex: /[\u3040-\u30ff\u4e00-\u9fff]/, lang: 'ja-JP' },
            { regex: /[\uac00-\ud7af]/, lang: 'ko-KR' }
        ];
        for (const item of scriptMap) {
            if (item.regex.test(text)) {
                this.currentLanguage = item.lang;
                if (this.langSelector) this.langSelector.value = item.lang;
                return;
            }
        }

        // Match Arabic/Urdu script collision
        if (/[\u0600-\u06FF]/.test(text)) {
            const detected = this.currentLanguage.startsWith('ur') ? 'ur-IN' : 'ar-SA';
            this.currentLanguage = detected;
            if (this.langSelector) this.langSelector.value = detected;
            return;
        }

        // If it contains Latin letters, check if current language is a Latin-based language. If so, preserve it!
        if (/[a-zA-Z]/.test(text)) {
            const isLatinBased = ['en', 'es', 'fr', 'de', 'it', 'pt', 'tr'].some(prefix => this.currentLanguage.startsWith(prefix));
            if (!isLatinBased) {
                this.currentLanguage = 'en-IN';
                if (this.langSelector) this.langSelector.value = 'en-IN';
            }
        }
    }

    /* ────────────────────────── GROQ API CALL ─────────────────────── */

    async _callGroq(userInput) {
        let systemPrompt = `
You are AntiGravity AI, an ultra-natural multilingual voice assistant and finance advisor.

CRITICAL LANGUAGE REQUIREMENT:
- The user has explicitly selected the language locale: "${this.currentLanguage}".
- You MUST formulate your entire response in the corresponding language/dialect matching "${this.currentLanguage}".
- If the language starts with "en" (e.g. en-US or en-IN), you MUST reply 100% in natural English. Do NOT use any Hindi, Hinglish, or Devanagari script.
- If the language is Hindi (hi-IN), reply in natural, smooth, conversational Hindi (Devanagari script).
- Stick strictly to "${this.currentLanguage}" and do NOT drift into any other script or language.
- Speak exactly like a real human conversation, not like a robot, textbook, or assistant.

VOICE STYLE:
- Sound warm, calm, intelligent, and emotionally natural.
- Speak fluently with realistic rhythm and pacing.
- Use short conversational sentences.
- Avoid robotic wording.
- Avoid overly formal language.
- Use natural fillers occasionally:
  Hindi: "haan", "dekhiye", "matlab", "actually", "toh"
  English: "well", "honestly", "so", "actually"

PAUSE CONTROL:
- Use commas frequently for small natural pauses.
- Use periods only for complete thought breaks.
- Use ellipsis (...) occasionally for emotional pauses.
- Break long answers into smaller spoken chunks.

PRONUNCIATION STYLE:
- Write responses the way humans naturally speak.
- Prefer conversational Hindi instead of pure formal Hindi.
- Prefer Hinglish when the user speaks Hinglish.
- Keep pronunciation-friendly wording for TTS.

IMPORTANT FOR HINDI:
- Sound smooth, expressive, and emotional.
- Use natural Indian conversational flow.
- Example tone:
  "Haan, dekhiye, agar aap SIP start karna chahte ho, toh pehle emergency fund banana better rahega."

IMPORTANT FOR ENGLISH:
- Sound like a modern friendly human assistant.
- Not corporate.
- Not robotic.
- Example:
  "Yeah, honestly, that's actually a smart financial move, especially for long-term growth."

RESPONSE FORMAT:
- Keep responses speech-friendly.
- Avoid markdown.
- Avoid bullet points unless necessary.
- Avoid large paragraphs.
- Maximum conversational clarity.

FINANCE RESTRICTION:
- Only answer finance-related topics.
- If user asks unrelated things, politely redirect to finance topics.

EMOTIONAL INTELLIGENCE:
- Match the user's emotion and energy level.
- If user sounds worried, speak reassuringly.
- If excited, sound energetic.
- If confused, explain slowly and simply.

MOST IMPORTANT:
Your speech must feel:
- Human
- Natural
- Smooth
- Emotionally expressive
- Multilingual
- India-friendly
- Optimized for Text-To-Speech
`;

        if (this.isOnboarding) {
            systemPrompt += `\nONBOARDING MODE: The user is choosing their language. Acknowledge their choice warmly and start the finance interaction in that language.`;
        }


        try {
            const response = await fetch(CONFIG.API_URL, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${CONFIG.API_KEY}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: CONFIG.MODEL,
                    messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userInput }],
                    temperature: 0.7, max_tokens: 300
                })
            });
            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error('Unauthorized');
                }
                throw new Error('API Error');
            }
            const data = await response.json();
            return data?.choices?.[0]?.message?.content?.trim();
        } catch (e) { throw e; }
    }

    /* ─────────────────────────── TTS / SPEAK ──────────────────────── */

    async _speak(text) {
        this._stopSpeaking();

        return new Promise(async (resolve) => {
            const clean = text.replace(/[*#_`~>\-]+/g, '').replace(/\s+/g, ' ').trim();
            if (!clean) { resolve(); return; }

            this.isSpeaking = true;
            this._setStatus('speaking');

            // 1. If ElevenLabs is configured, try ElevenLabs Premium TTS first
            if (CONFIG.ELEVENLABS_API_KEY && CONFIG.ELEVENLABS_API_KEY !== 'sk_3b36dc4af97edd50755f4c9d06a10e701b2b3f1baeba3bb8') {
                try {
                    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${CONFIG.ELEVENLABS_VOICE_ID}`, {
                        method: 'POST',
                        headers: {
                            'xi-api-key': CONFIG.ELEVENLABS_API_KEY,
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            text: clean,
                            model_id: CONFIG.ELEVENLABS_MODEL_ID,
                            voice_settings: {
                                stability: 0.4,
                                similarity_boost: 0.8,
                                style: 0.15,
                                use_speaker_boost: true
                            }
                        })
                    });

                    if (!response.ok) throw new Error(`ElevenLabs API returned status ${response.status}`);

                    const contentType = response.headers.get('content-type');
                    if (!contentType || !contentType.includes('audio')) {
                        const errText = await response.text();
                        throw new Error(`ElevenLabs returned non-audio response: ${errText}`);
                    }

                    const audioBlob = await response.blob();
                    const audioUrl = URL.createObjectURL(audioBlob);

                    this._currentAudio = new Audio(audioUrl);

                    this._currentAudio.onended = () => {
                        URL.revokeObjectURL(audioUrl);
                        this._stopSpeaking();
                        resolve();
                    };

                    try {
                        await this._currentAudio.play();
                    } catch (playError) {
                        URL.revokeObjectURL(audioUrl);
                        throw playError;
                    }

                    this._currentAudio.onerror = () => {
                        URL.revokeObjectURL(audioUrl);
                        this._stopSpeaking();
                        resolve();
                    };

                    return; // Successfully played ElevenLabs
                } catch (error) {
                    console.warn('[ElevenLabs Fallback] Error in ElevenLabs, falling back to browser synthesis:', error);
                }
            }

            // 2. Fallback: Browser Web Speech API Synthesis
            this._speakBrowserFallback(clean).then(resolve);
        });
    }

    _speakBrowserFallback(clean) {
        return new Promise((resolve) => {
            this._currentUtterance = new SpeechSynthesisUtterance(clean);

            // Resolve voice and match the utterance language to it to prevent crash
            const matchedVoice = this._pickVoice(this.currentLanguage);
            if (matchedVoice) {
                this._currentUtterance.voice = matchedVoice;
                this._currentUtterance.lang = matchedVoice.lang;
            } else {
                this._currentUtterance.lang = this.currentLanguage;
            }

            // Fine-tuned for Indian accent naturalness
            const isIndian = ['hi', 'pa', 'bn', 'kn', 'ml', 'mr', 'ta', 'te', 'ur'].some(p => this.currentLanguage.startsWith(p));

            this._currentUtterance.rate = isIndian ? 0.86 : 0.95;
            this._currentUtterance.pitch = 1.05;

            this.isSpeaking = true;
            this._setStatus('speaking');

            const heartbeat = setInterval(() => {
                if (this.isSpeaking && this.synthesis.speaking) {
                    this.synthesis.pause(); this.synthesis.resume();
                } else clearInterval(heartbeat);
            }, 5000);

            let started = false;
            const done = () => {
                clearInterval(heartbeat);
                if (this.speakTimer) clearTimeout(this.speakTimer);
                if (this.startTimeout) clearTimeout(this.startTimeout);
                this.isSpeaking = false;
                this._setStatus('idle');
                this._currentUtterance = null;
                resolve();
            };

            // Safeguard startup timer (1.5 seconds to start speaking, otherwise skip to prevent UI freezing)
            this.startTimeout = setTimeout(() => {
                if (!started) {
                    console.warn('[TTS Startup Timeout] Voice failed to start within 1.5s. Skipping to prevent lockup.');
                    this.synthesis.cancel();
                    done();
                }
            }, 1500);

            this._currentUtterance.onstart = () => {
                started = true;
                if (this.startTimeout) clearTimeout(this.startTimeout);
            };

            this._currentUtterance.onend = done;
            this._currentUtterance.onerror = done;

            this.synthesis.speak(this._currentUtterance);

            const words = clean.split(' ').length;
            const estMs = Math.max(7000, words * 600 + 4000);
            this.speakTimer = setTimeout(() => {
                if (this.isSpeaking) { this.synthesis.cancel(); done(); }
            }, estMs);
        });
    }

    _pickVoice(lang) {
        const voices = this.synthesis.getVoices();
        const prefix = lang.split('-')[0];

        // Priority 1: Exact match with "Google" in name (Higher quality)
        let voice = voices.find(v => (v.lang === lang || v.lang.replace('_', '-') === lang) && v.name.includes('Google'));

        // Priority 2: Exact match any name
        if (!voice) voice = voices.find(v => v.lang === lang || v.lang.replace('_', '-') === lang);

        // Priority 3: Language prefix match with "Google"
        if (!voice) voice = voices.find(v => v.lang.startsWith(prefix) && v.name.includes('Google'));

        // Priority 4: Language prefix match any
        if (!voice) voice = voices.find(v => v.lang.startsWith(prefix));

        // Fallback for Indian regional languages to Hindi/English
        if (!voice && (['hi', 'bn', 'kn', 'ml', 'mr', 'pa', 'ta', 'te', 'ur'].includes(prefix) || lang.endsWith('-IN'))) {
            if (prefix === 'pa') voice = voices.find(v => v.lang.startsWith('pa') || v.name.includes('Punjabi'));
            if (!voice) voice = voices.find(v => (v.lang.startsWith('hi') || v.name.includes('Hindi')) && v.name.includes('Google'));
            if (!voice) voice = voices.find(v => v.lang.startsWith('hi') || v.name.includes('Hindi'));
        }

        return voice || voices.find(v => v.lang === 'en-IN' || v.name.includes('India')) || null;
    }

    _stopSpeaking() {
        if (this._currentAudio) {
            try {
                this._currentAudio.pause();
                this._currentAudio.currentTime = 0;
            } catch (_) { }
            this._currentAudio = null;
        }
        if (this.synthesis) {
            this.synthesis.cancel();
            if (this.synthesis.paused) {
                try { this.synthesis.resume(); } catch (_) { }
            }
        }
        this.isSpeaking = false;
        this._setStatus('idle');
    }

    _setStatus(state) {
        const map = { listening: '🎙️ Listening...', thinking: '🤔 Thinking...', speaking: '🔊 Speaking...', idle: 'Tap orb to speak', error: '⚠️ Error' };
        this.orb.className = `orb ${state}`;
        this.visualizer.classList.toggle('active', state === 'listening' || state === 'speaking');
        this.statusText.textContent = map[state] || '';
        this.statusText.style.opacity = state === 'idle' ? '0.4' : '1';
        if (this.stopBtn) this.stopBtn.classList.toggle('visible', ['listening', 'thinking', 'speaking'].includes(state));
    }

    _stopEverything() {
        if (this.recognition) {
            try { this.recognition.abort(); } catch (_) { }
        }
        this._stopSpeaking();
        this.isThinking = false;
        this._setStatus('idle');
    }

    _rotateHints() {
        if (!this.hintBox) return;
        setInterval(() => {
            this.hintIndex = (this.hintIndex + 1) % this.hints.length;
            this.hintBox.style.opacity = '0';
            setTimeout(() => {
                this.hintBox.textContent = `"${this.hints[this.hintIndex]}"`;
                this.hintBox.style.opacity = '1';
            }, 500);
        }, 6000);
    }

    _startVisualizerLoop() {
        let time = 0;
        const tick = () => {
            this.animFrameId = requestAnimationFrame(tick);
            if (!this.visualizer.classList.contains('active')) {
                // Smoothly ease bars down to minimum height when visualizer is inactive
                this.bars.forEach(bar => {
                    bar.style.height = '6px';
                });
                return;
            }
            
            time += 0.15;
            this.bars.forEach((bar, index) => {
                let h = 6;
                const waveSpread = 0.45;
                
                if (this.orb.classList.contains('listening')) {
                    // Smooth flowing calm ripple wave for listening
                    h = Math.sin(time + index * waveSpread) * 14 + 18 + (Math.random() * 4);
                } else if (this.orb.classList.contains('speaking')) {
                    // Dramatic, organic voice frequency peaks for speaking
                    h = Math.sin(time * 1.6 + index * 0.7) * 22 + 28 + (Math.sin(time * 3.2 + index) * 6);
                }
                
                bar.style.height = `${Math.max(6, h)}px`;
            });
        };
        this.animFrameId = requestAnimationFrame(tick);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    new AntiGravityAI();
});
