/* ==========================================================================
   Shri Krishna: The Purna Avatar
   Gentle, Lightweight Vanilla JavaScript
   - Falling flower petals & soft glow particles (hero section)
   - Scroll reveal transitions (respects reduced motion)
   - Mobile navigation toggle
   - Daily Bhagavad Gita Shloka of the Day (accurate verses)
   - Daily Original Devotional Reflections (clearly distinct from Gita)
   - Interactive Naam Jaap Counter (108-bead mala tracker in localStorage)
   - Copy Shloka / Reflection helper with toast feedback
   - Favourite Leelas & Saved Shlokas (localStorage)
   - Era / Topic / Gallery filters & Story Expand/Collapse
   - Accessible Gallery Lightbox modal
   - Optional Gentle Web Audio API Tanpura Drone (Sa-Pa)
   - Back to top button
   ========================================================================== */

(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ----------------------------------------------------------------------
       Verified Bhagavad Gita Shlokas (used for Shloka of the Day)
       ---------------------------------------------------------------------- */
    const dailyGitaShlokas = [
        {
            ref: 'Bhagavad Gita 2.47',
            sanskrit: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥',
            translit: 'Karmanye vādhikāraste mā phaleṣu kadācana |\nMā karma-phala-hetur bhūr mā te saṅgo ’stvakarmaṇi ||',
            hindi: 'तुम्हारा अधिकार केवल अपने कर्म करने में है, उसके फलों में कभी नहीं। तुम कर्मफल की कामना से कर्म मत करो, और न ही अकर्मण्यता (कर्म न करने) में तुम्हारी आसक्ति हो।',
            english: 'You have a right to perform your prescribed duties alone, never to the fruits of your actions. Never let the fruits be your motive, nor be attached to inaction.'
        },
        {
            ref: 'Bhagavad Gita 9.26',
            sanskrit: 'पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति।\nतदहं भक्त्युपहृतमश्नामि प्रयतात्मनः॥',
            translit: 'Patraṁ puṣpaṁ phalaṁ toyaṁ yo me bhaktyā prayacchati |\nTad ahaṁ bhakty-upahṛtam aśnāmi prayatātmanaḥ ||',
            hindi: 'जो कोई भी प्रेम और भक्ति से मुझे एक पत्ता, एक फूल, एक फल या थोड़ा जल अर्पण करता है, शुद्ध हृदय वाले उस भक्त का प्रेमपूर्वक दिया हुआ उपहार मैं स्वीकार करता हूँ।',
            english: 'If someone offers Me with love and devotion a leaf, a flower, a fruit, or water, I lovingly accept that offering from a pure-hearted devotee.'
        },
        {
            ref: 'Bhagavad Gita 4.7',
            sanskrit: 'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्॥',
            translit: 'Yadā yadā hi dharmasya glānir bhavati bhārata |\nAbhyutthānam adharmasya tadātmānaṁ sṛjāmy aham ||',
            hindi: 'हे अर्जुन! जब-जब धर्म की हानि होती है और अधर्म बढ़ने लगता है, तब-तब मैं स्वयं प्रकट होता हूँ।',
            english: 'Whenever righteousness declines and unrighteousness rises, O Arjuna, at that time I manifest Myself upon the earth.'
        },
        {
            ref: 'Bhagavad Gita 6.5',
            sanskrit: 'उद्धरेदात्मनात्मानं नात्मानमवसादयेत्।\nआत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः॥',
            translit: 'Uddhared ātmanātmānaṁ nātmānam avasādayet |\nĀtmaiva hy ātmano bandhur ātmaiva ripur ātmanaḥ ||',
            hindi: 'मनुष्य को अपने मन और संकल्प से स्वयं का उद्धार करना चाहिए, अपने आपको नीचे नहीं गिराना चाहिए। यह मन ही मनुष्य का सबसे अच्छा मित्र है और यही शत्रु भी।',
            english: 'Let a person lift themselves by their own self; never degrade oneself. For the mind alone is one’s true friend, and the mind alone is one’s enemy.'
        },
        {
            ref: 'Bhagavad Gita 9.22',
            sanskrit: 'अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते।\nतेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम्॥',
            translit: 'Ananyāś cintayanto māṁ ye janāḥ paryupāsate |\nTeṣāṁ nityābhiyuktānāṁ yoga-kṣemaṁ vahāmy aham ||',
            hindi: 'जो भक्त अनन्य भाव से मेरा चिंतन और उपासना करते हैं, सदैव मुझमें लीन रहते हैं, उनका योग और क्षेम (आवश्यकताओं की पूर्ति और रक्षा) मैं स्वयं वहन करता हूँ।',
            english: 'To those who constantly worship Me with undivided devotion, meditating upon Me always, I personally provide what they lack and preserve what they have.'
        },
        {
            ref: 'Bhagavad Gita 18.66',
            sanskrit: 'सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज।\nअहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः॥',
            translit: 'Sarva-dharmān parityajya mām ekaṁ śaraṇaṁ vraja |\nAhaṁ tvāṁ sarva-pāpebhyo mokṣayiṣyāmi mā śucaḥ ||',
            hindi: 'सभी सांसारिक सहारों का अहंकार त्यागकर केवल मेरी शरण में आ जाओ। मैं तुम्हें समस्त पापों और बंधनों से मुक्त कर दूँगा; शोक मत करो।',
            english: 'Abandon all varieties of anxious reliance on self-effort alone and surrender unto Me. I shall liberate you from all sorrowful bondage; do not fear.'
        },
        {
            ref: 'Bhagavad Gita 2.23',
            sanskrit: 'नैनं छिन्दन्ति शस्त्राणि नैनं दहति पावकः।\nन चैनं क्लेदयन्त्यापो न शोषयति मारुतः॥',
            translit: 'Nainaṁ chindanti śastrāṇi nainaṁ dahati pāvakaḥ |\nNa cainaṁ kledayanty āpo na śoṣayati mārutaḥ ||',
            hindi: 'इस आत्मा को न कोई शस्त्र काट सकता है, न अग्नि जला सकती है, न जल गीला कर सकता है और न वायु सुखा सकती है।',
            english: 'Weapons cannot cleave the soul, fire cannot burn it, water cannot wet it, and wind cannot wither it.'
        }
    ];

    /* ----------------------------------------------------------------------
       Original Devotional Reflections (Clearly distinct from Gita verses)
       ---------------------------------------------------------------------- */
    const devotionalReflections = [
        {
            text: 'When the mind grows noisy with worry, pause and breathe gently in the remembrance of Kanha Ji. Peace rarely arrives from solving everything at once; it enters the moment the heart lets go.',
            theme: 'Devotional Reflection · Stillness'
        },
        {
            text: 'Just as Mother Yashoda bound the infinite Lord with a simple chord of affection, true devotion does not require grand displays — only sincerity, humility, and a tender heart.',
            theme: 'Devotional Reflection · Simplicity'
        },
        {
            text: 'A flute can sing sweetly only because it is hollow inside. When we empty our hearts of pride and resentment, grace naturally flows through our lives as music.',
            theme: 'Devotional Reflection · Humility'
        },
        {
            text: 'In Vrindavan, even the dust feels sacred because every step was taken with love. Carry that spirit home: treat your ordinary duties today as a quiet offering.',
            theme: 'Devotional Reflection · Everyday Bhakti'
        },
        {
            text: 'Krishna did not ask Sudama for a kingdom — he welcomed a humble fistful of flattened rice with tears of joy. Never belittle the small kindnesses you offer with genuine love.',
            theme: 'Devotional Reflection · Friendship'
        },
        {
            text: 'Remembering “Radhe Radhe” softens anger before it can speak and reminds the soul that grace is always closer than fear.',
            theme: 'Devotional Reflection · Remembrance'
        },
        {
            text: 'When storms gather overhead like the rains of Indra, shelter is not found in stubborn pride, but in turning calmly toward the Divine with steady trust.',
            theme: 'Devotional Reflection · Faith'
        },
        {
            text: 'Look at the cows of Braj listening in peace beside the Yamuna: quiet contentment is one of the highest forms of spiritual wealth.',
            theme: 'Devotional Reflection · Contentment'
        },
        {
            text: 'Like Draupadi calling out in her deepest moment of helplessness, surrender begins the instant we stop pretending we can carry every burden alone.',
            theme: 'Devotional Reflection · Surrender'
        },
        {
            text: 'Walk gently with others today. The same gentle presence smiling beneath the Kadamba tree dwells quietly within every living being.',
            theme: 'Devotional Reflection · Compassion'
        }
    ];

    /* ----------------------------------------------------------------------
       Toast Notification Helper
       ---------------------------------------------------------------------- */
    let toastTimer = null;
    function showToast(message) {
        let toast = document.getElementById('site-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'site-toast';
            toast.className = 'toast';
            toast.setAttribute('role', 'status');
            toast.setAttribute('aria-live', 'polite');
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('is-visible');
        }, 2400);
    }

    function copyText(text, successMsg) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => {
                showToast(successMsg || 'Copied to clipboard. Radhe Radhe!');
            }).catch(() => fallbackCopy(text, successMsg));
        } else {
            fallbackCopy(text, successMsg);
        }
    }

    function fallbackCopy(text, successMsg) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand('copy');
            showToast(successMsg || 'Copied to clipboard. Radhe Radhe!');
        } catch (err) {
            showToast('Unable to copy automatically.');
        }
        document.body.removeChild(ta);
    }

    /* ----------------------------------------------------------------------
       1. Mobile Navigation Toggle
       ---------------------------------------------------------------------- */
    const navToggle = document.querySelector('.nav-toggle');
    const siteNav = document.querySelector('nav.site-nav');
    if (navToggle && siteNav) {
        navToggle.addEventListener('click', () => {
            const isOpen = siteNav.classList.toggle('is-open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
            navToggle.textContent = isOpen ? 'Close Menu' : 'Menu';
        });
    }

    /* ----------------------------------------------------------------------
       2. Subtle Falling Flower Petals & Soft Glowing Particles (Hero Canvas)
       ---------------------------------------------------------------------- */
    const petalCanvas = document.getElementById('hero-petals');
    if (petalCanvas && !prefersReducedMotion) {
        const ctx = petalCanvas.getContext('2d');
        let width = 0;
        let height = 0;
        let particles = [];
        const petalColors = [
            'rgba(255, 206, 86, 0.55)',   // soft marigold gold
            'rgba(248, 219, 178, 0.5)',   // pale sandalwood cream
            'rgba(242, 184, 172, 0.42)',  // muted rose/lotus petal
            'rgba(255, 236, 153, 0.48)'   // soft kadamba pollen glow
        ];

        function resizeCanvas() {
            const parent = petalCanvas.parentElement;
            width = petalCanvas.width = parent ? parent.offsetWidth : window.innerWidth;
            height = petalCanvas.height = parent ? parent.offsetHeight : 600;
        }

        function createParticle(randomY) {
            const isPetal = Math.random() > 0.35;
            return {
                x: Math.random() * width,
                y: randomY ? Math.random() * height : -15,
                size: isPetal ? 3 + Math.random() * 4.2 : 1.4 + Math.random() * 2,
                speedY: isPetal ? 0.25 + Math.random() * 0.45 : 0.12 + Math.random() * 0.25,
                swayAmp: 0.4 + Math.random() * 0.7,
                swaySpeed: 0.008 + Math.random() * 0.014,
                angle: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 0.018,
                phase: Math.random() * Math.PI * 2,
                isPetal,
                color: petalColors[Math.floor(Math.random() * petalColors.length)]
            };
        }

        resizeCanvas();
        const count = Math.min(28, Math.max(14, Math.floor(width / 48)));
        particles = Array.from({ length: count }, () => createParticle(true));
        window.addEventListener('resize', resizeCanvas);

        function animatePetals() {
            ctx.clearRect(0, 0, width, height);
            for (const p of particles) {
                p.phase += p.swaySpeed;
                p.y += p.speedY;
                p.x += Math.sin(p.phase) * p.swayAmp;
                p.angle += p.spin;

                if (p.y > height + 20) {
                    Object.assign(p, createParticle(false));
                }

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.fillStyle = p.color;

                if (p.isPetal) {
                    ctx.rotate(p.angle);
                    ctx.beginPath();
                    ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    ctx.beginPath();
                    ctx.arc(0, 0, p.size, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.restore();
            }
            requestAnimationFrame(animatePetals);
        }

        animatePetals();
    }

    /* ----------------------------------------------------------------------
       3. Gentle Scroll Reveal Animations
       ---------------------------------------------------------------------- */
    const revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length > 0) {
        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            revealEls.forEach(el => el.classList.add('is-visible'));
        } else {
            const observer = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

            revealEls.forEach(el => observer.observe(el));
        }
    }

    /* ----------------------------------------------------------------------
       4. Featured "Shloka of the Day" Widget
       ---------------------------------------------------------------------- */
    const dailyShlokaEl = document.getElementById('daily-shloka-box');
    if (dailyShlokaEl) {
        const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % dailyGitaShlokas.length;
        let currentIdx = dayIndex;

        const elSanskrit = dailyShlokaEl.querySelector('[data-shloka="sanskrit"]');
        const elTranslit = dailyShlokaEl.querySelector('[data-shloka="translit"]');
        const elRef = dailyShlokaEl.querySelector('[data-shloka="ref"]');
        const elHindi = dailyShlokaEl.querySelector('[data-shloka="hindi"]');
        const elEnglish = dailyShlokaEl.querySelector('[data-shloka="english"]');
        const btnCopy = dailyShlokaEl.querySelector('[data-action="copy-daily-shloka"]');
        const btnNext = dailyShlokaEl.querySelector('[data-action="next-daily-shloka"]');

        function renderDailyShloka() {
            const s = dailyGitaShlokas[currentIdx];
            if (elSanskrit) elSanskrit.innerHTML = s.sanskrit.replace(/\n/g, '<br>');
            if (elTranslit) elTranslit.innerHTML = s.translit.replace(/\n/g, '<br>');
            if (elRef) elRef.textContent = `— ${s.ref}`;
            if (elHindi) elHindi.textContent = s.hindi;
            if (elEnglish) elEnglish.textContent = s.english;
        }

        renderDailyShloka();

        if (btnNext) {
            btnNext.addEventListener('click', () => {
                currentIdx = (currentIdx + 1) % dailyGitaShlokas.length;
                renderDailyShloka();
            });
        }

        if (btnCopy) {
            btnCopy.addEventListener('click', () => {
                const s = dailyGitaShlokas[currentIdx];
                const formatted = `${s.sanskrit}\n\n${s.translit}\n— ${s.ref}\n\nHindi: ${s.hindi}\nEnglish: ${s.english}`;
                copyText(formatted, 'Shloka copied with meaning. Radhe Radhe!');
            });
        }
    }

    /* ----------------------------------------------------------------------
       5. Daily Krishna Devotional Reflection Widget
       ---------------------------------------------------------------------- */
    const reflectionEl = document.getElementById('daily-reflection-widget');
    if (reflectionEl) {
        let refIdx = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % devotionalReflections.length;
        const quoteText = reflectionEl.querySelector('.reflection-quote');
        const quoteTheme = reflectionEl.querySelector('.reflection-theme');
        const nextBtn = reflectionEl.querySelector('[data-action="next-reflection"]');
        const copyBtn = reflectionEl.querySelector('[data-action="copy-reflection"]');

        function renderReflection() {
            const r = devotionalReflections[refIdx];
            if (quoteText) {
                quoteText.style.opacity = '0';
                setTimeout(() => {
                    quoteText.textContent = `“${r.text}”`;
                    if (quoteTheme) quoteTheme.textContent = r.theme;
                    quoteText.style.opacity = '1';
                }, prefersReducedMotion ? 0 : 160);
            }
        }

        renderReflection();

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                refIdx = (refIdx + 1) % devotionalReflections.length;
                renderReflection();
            });
        }

        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                const r = devotionalReflections[refIdx];
                copyText(`“${r.text}”\n(${r.theme} — Shri Krishna Devotional Website)`, 'Reflection copied. Radhe Radhe!');
            });
        }
    }

    /* ----------------------------------------------------------------------
       6. Naam Jaap Counter (108-bead mala, persisted in localStorage)
       ---------------------------------------------------------------------- */
    const jaapWidget = document.getElementById('naam-jaap-widget');
    if (jaapWidget) {
        const storageKey = 'shriKrishna_naamJaap_v1';
        let state = { mantra: 'राधे राधे', count: 0 };
        try {
            const saved = JSON.parse(localStorage.getItem(storageKey));
            if (saved && typeof saved.count === 'number' && typeof saved.mantra === 'string') {
                state = saved;
            }
        } catch (e) { /* ignore storage errors */ }

        const countEl = jaapWidget.querySelector('.jaap-number');
        const roundsEl = jaapWidget.querySelector('.jaap-rounds');
        const progressEl = jaapWidget.querySelector('.jaap-progress-fill');
        const tapBtn = jaapWidget.querySelector('.jaap-tap-btn');
        const noteEl = jaapWidget.querySelector('.jaap-note');
        const resetBtn = jaapWidget.querySelector('[data-action="reset-jaap"]');
        const choiceBtns = jaapWidget.querySelectorAll('.mantra-choice');

        function saveJaap() {
            try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch (e) {}
        }

        function renderJaap(justCompletedRound) {
            const rounds = Math.floor(state.count / 108);
            const inRound = state.count % 108;
            const pct = (inRound / 108) * 100;

            if (countEl) countEl.textContent = String(state.count);
            if (roundsEl) {
                roundsEl.textContent = `${rounds} completed mala${rounds === 1 ? '' : 's'} · ${inRound} / 108 in current round`;
            }
            if (progressEl) {
                progressEl.style.width = `${state.count > 0 && inRound === 0 ? 100 : pct}%`;
            }
            if (tapBtn) {
                tapBtn.textContent = state.mantra;
            }
            choiceBtns.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.mantra === state.mantra);
            });
            if (noteEl) {
                if (justCompletedRound) {
                    noteEl.textContent = `॥ शुभ ॥ One mala (108) of ${state.mantra} completed.`;
                } else if (state.count === 0) {
                    noteEl.textContent = 'Click gently with each repetition.';
                } else {
                    noteEl.textContent = `Repeating: ${state.mantra}`;
                }
            }
        }

        renderJaap(false);

        if (tapBtn) {
            tapBtn.addEventListener('click', () => {
                state.count += 1;
                const completedRound = state.count > 0 && state.count % 108 === 0;
                saveJaap();
                renderJaap(completedRound);
                if (completedRound) {
                    showToast(`108 repetitions completed! ${state.mantra}`);
                }
            });
        }

        choiceBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                state.mantra = btn.dataset.mantra || 'राधे राधे';
                saveJaap();
                renderJaap(false);
            });
        });

        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                if (state.count === 0) return;
                if (window.confirm('Reset your Naam Jaap counter back to zero?')) {
                    state.count = 0;
                    saveJaap();
                    renderJaap(false);
                    showToast('Naam Jaap counter reset.');
                }
            });
        }
    }

    /* ----------------------------------------------------------------------
       7. Copy Shloka Buttons & Saved Shlokas (sayings.html)
       ---------------------------------------------------------------------- */
    const savedShlokasKey = 'shriKrishna_savedShlokas_v1';
    function getSavedSet(key) {
        try {
            const arr = JSON.parse(localStorage.getItem(key));
            return new Set(Array.isArray(arr) ? arr : []);
        } catch (e) {
            return new Set();
        }
    }
    function persistSet(key, setObj) {
        try {
            localStorage.setItem(key, JSON.stringify(Array.from(setObj)));
        } catch (e) {}
    }

    const savedShlokas = getSavedSet(savedShlokasKey);

    document.querySelectorAll('[data-copy-shloka]').forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.wisdom-card');
            if (!card) return;
            const sanskrit = card.querySelector('.sanskrit-verse')?.innerText.trim() || '';
            const translit = card.querySelector('.translit-line')?.innerText.trim() || '';
            const ref = card.querySelector('.saying-box footer')?.innerText.trim() || '';
            const hindi = card.querySelector('[data-field="hindi"]')?.innerText.trim() || '';
            const english = card.querySelector('[data-field="english"]')?.innerText.trim() || '';
            const text = `${sanskrit}\n\n${translit}\n${ref}\n\nHindi: ${hindi}\nEnglish: ${english}`;
            copyText(text, 'Bhagavad Gita shloka copied.');
        });
    });

    document.querySelectorAll('[data-save-shloka]').forEach(btn => {
        const id = btn.dataset.saveShloka;
        function syncBtn() {
            const isSaved = savedShlokas.has(id);
            btn.classList.toggle('is-saved', isSaved);
            btn.setAttribute('aria-pressed', String(isSaved));
            btn.textContent = isSaved ? '★ Saved' : '☆ Save Shloka';
        }
        syncBtn();
        btn.addEventListener('click', () => {
            if (savedShlokas.has(id)) {
                savedShlokas.delete(id);
                showToast('Removed from saved shlokas.');
            } else {
                savedShlokas.add(id);
                showToast('Shloka saved to your favourites.');
            }
            persistSet(savedShlokasKey, savedShlokas);
            syncBtn();
            if (typeof window.updateShlokaFilter === 'function') {
                window.updateShlokaFilter();
            }
        });
    });

    // Gita topic filter
    const gitaFilterBar = document.querySelector('[data-filter-group="gita"]');
    if (gitaFilterBar) {
        const cards = document.querySelectorAll('.wisdom-card[data-topic]');
        const emptyState = document.getElementById('gita-empty');
        let activeTopic = 'all';

        function applyGitaFilter() {
            let shown = 0;
            cards.forEach(card => {
                const topics = (card.dataset.topic || '').split(' ');
                const id = card.id;
                const match = activeTopic === 'all'
                    || (activeTopic === 'saved' && savedShlokas.has(id))
                    || topics.includes(activeTopic);
                card.style.display = match ? '' : 'none';
                if (match) shown += 1;
            });
            if (emptyState) {
                emptyState.style.display = shown === 0 ? 'block' : 'none';
            }
        }
        window.updateShlokaFilter = applyGitaFilter;

        gitaFilterBar.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                gitaFilterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeTopic = btn.dataset.filter || 'all';
                applyGitaFilter();
            });
        });
    }

    /* ----------------------------------------------------------------------
       8. Favourite Leelas, Era Filter & Story Expand/Collapse (leelas.html)
       ---------------------------------------------------------------------- */
    const favLeelasKey = 'shriKrishna_favLeelas_v1';
    const favLeelas = getSavedSet(favLeelasKey);

    function updateFavBadge() {
        const badge = document.getElementById('fav-leela-count');
        if (badge) {
            badge.textContent = favLeelas.size > 0 ? ` (${favLeelas.size})` : '';
        }
    }
    updateFavBadge();

    document.querySelectorAll('[data-fav-leela]').forEach(btn => {
        const id = btn.dataset.favLeela;
        function syncFav() {
            const isFav = favLeelas.has(id);
            btn.classList.toggle('is-saved', isFav);
            btn.setAttribute('aria-pressed', String(isFav));
            btn.textContent = isFav ? '★ Favourited' : '☆ Favourite Story';
        }
        syncFav();
        btn.addEventListener('click', () => {
            if (favLeelas.has(id)) {
                favLeelas.delete(id);
                showToast('Removed from favourite stories.');
            } else {
                favLeelas.add(id);
                showToast('Story added to your favourites.');
            }
            persistSet(favLeelasKey, favLeelas);
            syncFav();
            updateFavBadge();
            if (typeof window.updateLeelaFilter === 'function') {
                window.updateLeelaFilter();
            }
        });
    });

    // Story expand / collapse toggles
    document.querySelectorAll('[data-toggle-story]').forEach(btn => {
        const targetId = btn.dataset.toggleStory;
        const target = document.getElementById(targetId);
        if (!target) return;
        btn.addEventListener('click', () => {
            const collapsed = target.classList.toggle('is-collapsed');
            btn.setAttribute('aria-expanded', String(!collapsed));
            btn.textContent = collapsed ? 'Read Full Story & Meaning' : 'Show Less';
        });
    });

    // Automatically open target story when arriving via #hash link
    function openHashStory() {
        if (!window.location.hash) return;
        const card = document.querySelector(window.location.hash);
        if (card && card.classList.contains('leela-detail-card')) {
            const ext = card.querySelector('.leela-extended');
            const toggleBtn = card.querySelector('[data-toggle-story]');
            if (ext && ext.classList.contains('is-collapsed')) {
                ext.classList.remove('is-collapsed');
                if (toggleBtn) {
                    toggleBtn.setAttribute('aria-expanded', 'true');
                    toggleBtn.textContent = 'Show Less';
                }
            }
        }
    }
    openHashStory();
    window.addEventListener('hashchange', openHashStory);

    // Era / Favourites filter on leelas.html
    const leelaFilterBar = document.querySelector('[data-filter-group="leelas"]');
    if (leelaFilterBar) {
        const cards = document.querySelectorAll('.leela-detail-card[data-era]');
        const emptyState = document.getElementById('leelas-empty');
        let activeEra = 'all';

        function applyLeelaFilter() {
            let shown = 0;
            cards.forEach(card => {
                const match = activeEra === 'all'
                    || (activeEra === 'favourites' && favLeelas.has(card.id))
                    || card.dataset.era === activeEra;
                card.style.display = match ? '' : 'none';
                if (match) shown += 1;
            });
            if (emptyState) {
                emptyState.style.display = shown === 0 ? 'block' : 'none';
            }
        }
        window.updateLeelaFilter = applyLeelaFilter;

        leelaFilterBar.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                leelaFilterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeEra = btn.dataset.filter || 'all';
                applyLeelaFilter();
            });
        });
    }

    /* ----------------------------------------------------------------------
       9. Gallery Filtering & Accessible Lightbox Modal
       ---------------------------------------------------------------------- */
    const galleryFilterBar = document.querySelector('[data-filter-group="gallery"]');
    if (galleryFilterBar) {
        const items = document.querySelectorAll('.gallery-card[data-category]');
        galleryFilterBar.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                galleryFilterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const cat = btn.dataset.filter || 'all';
                items.forEach(item => {
                    const match = cat === 'all' || (item.dataset.category || '').split(' ').includes(cat);
                    item.style.display = match ? '' : 'none';
                });
            });
        });
    }

    const lightboxTriggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
    if (lightboxTriggers.length > 0) {
        let modal = document.getElementById('gallery-lightbox');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'gallery-lightbox';
            modal.className = 'lightbox-modal';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            modal.setAttribute('aria-label', 'Devotional painting viewer');
            modal.innerHTML = `
                <div class="lightbox-content">
                    <button type="button" class="lightbox-close" aria-label="Close viewer">&times;</button>
                    <button type="button" class="lightbox-prev" aria-label="Previous painting">&#8249;</button>
                    <img src="" alt="">
                    <button type="button" class="lightbox-next" aria-label="Next painting">&#8250;</button>
                    <div class="lightbox-caption">
                        <h3></h3>
                        <p></p>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }

        const lbImg = modal.querySelector('img');
        const lbTitle = modal.querySelector('h3');
        const lbDesc = modal.querySelector('p');
        const lbClose = modal.querySelector('.lightbox-close');
        const lbPrev = modal.querySelector('.lightbox-prev');
        const lbNext = modal.querySelector('.lightbox-next');

        let visibleItems = [];
        let lbIdx = 0;

        function showSlide(index) {
            if (!visibleItems.length) return;
            lbIdx = (index + visibleItems.length) % visibleItems.length;
            const trigger = visibleItems[lbIdx];
            lbImg.src = trigger.dataset.lightboxSrc;
            lbImg.alt = trigger.dataset.lightboxTitle || 'Shri Krishna devotional painting';
            lbTitle.textContent = trigger.dataset.lightboxTitle || '';
            lbDesc.textContent = trigger.dataset.lightboxDesc || '';
        }

        function openLightbox(clickedTrigger) {
            visibleItems = lightboxTriggers.filter(t => {
                const card = t.closest('.gallery-card');
                return !card || card.style.display !== 'none';
            });
            const start = visibleItems.indexOf(clickedTrigger);
            showSlide(start >= 0 ? start : 0);
            modal.classList.add('is-open');
            document.body.style.overflow = 'hidden';
            lbClose.focus();
        }

        function closeLightbox() {
            modal.classList.remove('is-open');
            document.body.style.overflow = '';
        }

        lightboxTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => openLightbox(trigger));
        });

        lbClose.addEventListener('click', closeLightbox);
        lbPrev.addEventListener('click', () => showSlide(lbIdx - 1));
        lbNext.addEventListener('click', () => showSlide(lbIdx + 1));
        modal.addEventListener('click', e => {
            if (e.target === modal) closeLightbox();
        });
        document.addEventListener('keydown', e => {
            if (!modal.classList.contains('is-open')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') showSlide(lbIdx - 1);
            if (e.key === 'ArrowRight') showSlide(lbIdx + 1);
        });
    }

    /* ----------------------------------------------------------------------
       10. Optional Gentle Ambient Tanpura Drone (Offline Web Audio API)
           No external audio file dependencies; strictly opt-in by user click
       ---------------------------------------------------------------------- */
    const audioBtn = document.getElementById('tanpura-toggle');
    if (audioBtn) {
        let audioCtx = null;
        let masterGain = null;
        let isPlaying = false;
        let oscNodes = [];

        function startTanpura() {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) {
                showToast('Ambient drone is not supported in this browser.');
                return;
            }
            if (!audioCtx) {
                audioCtx = new AudioCtx();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }

            masterGain = audioCtx.createGain();
            masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
            masterGain.gain.exponentialRampToValueAtTime(0.06, audioCtx.currentTime + 1.8);

            const filter = audioCtx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 520;
            filter.Q.value = 1.2;

            filter.connect(masterGain);
            masterGain.connect(audioCtx.destination);

            // Soft meditative Sa (D3 ~146.83 Hz) - Pa (A3 ~220 Hz) - Sa (D4 ~293.66 Hz)
            const freqs = [146.83, 220.0, 293.66, 147.25];
            oscNodes = freqs.map((f, i) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = i === 1 ? 'triangle' : 'sine';
                osc.frequency.value = f;
                gain.gain.value = i === 0 ? 0.45 : i === 3 ? 0.12 : 0.25;

                // Very slow subtle shimmer LFO
                const lfo = audioCtx.createOscillator();
                const lfoGain = audioCtx.createGain();
                lfo.frequency.value = 0.12 + i * 0.04;
                lfoGain.gain.value = 0.08;
                lfo.connect(lfoGain);
                lfoGain.connect(gain.gain);
                lfo.start();

                osc.connect(gain);
                gain.connect(filter);
                osc.start();
                return { osc, lfo };
            });

            isPlaying = true;
            audioBtn.classList.add('is-playing');
            audioBtn.setAttribute('aria-pressed', 'true');
            const label = audioBtn.querySelector('.audio-label');
            if (label) label.textContent = 'Tanpura On';
            showToast('Gentle ambient tanpura drone playing.');
        }

        function stopTanpura() {
            if (masterGain && audioCtx) {
                const now = audioCtx.currentTime;
                masterGain.gain.cancelScheduledValues(now);
                masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
                masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
                const toStop = oscNodes.slice();
                setTimeout(() => {
                    toStop.forEach(pair => {
                        try { pair.osc.stop(); pair.lfo.stop(); } catch (e) {}
                    });
                }, 650);
            }
            oscNodes = [];
            isPlaying = false;
            audioBtn.classList.remove('is-playing');
            audioBtn.setAttribute('aria-pressed', 'false');
            const label = audioBtn.querySelector('.audio-label');
            if (label) label.textContent = 'Tanpura';
        }

        audioBtn.addEventListener('click', () => {
            if (isPlaying) {
                stopTanpura();
            } else {
                startTanpura();
            }
        });
    }

    /* ----------------------------------------------------------------------
       11. Back to Top Button & Naam Jaap Shortcut Visibility
       ---------------------------------------------------------------------- */
    const backBtn = document.getElementById('back-to-top');
    if (backBtn) {
        window.addEventListener('scroll', () => {
            backBtn.classList.toggle('is-visible', window.scrollY > 420);
        }, { passive: true });
        backBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
    }

    const jaapShortcut = document.getElementById('jaap-shortcut');
    if (jaapShortcut && jaapWidget && 'IntersectionObserver' in window) {
        const jaapObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                jaapShortcut.classList.toggle('is-hidden', entry.isIntersecting);
            });
        }, { threshold: 0.25 });
        jaapObserver.observe(jaapWidget);
    }
})();
