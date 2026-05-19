document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================================================
       Module 1: Concept Flashcards (index.html)
       ========================================================================== */
    const flashcardsContainer = document.getElementById('flashcards-container');
    if (flashcardsContainer) {
        const vocab = [
            { term: "الوطنية (Patriotism)", def: "الانتماء العاطفي للوطن والتعلق برموزه، وتتجلى في الاستعداد للدفاع عنه وتفضيل مصالحه." },
            { term: "المواطنة (Citizenship)", def: "علاقة قانونية تمنح الفرد حقوقاً مدنية وسياسية واجتماعية مقابل واجبات والتزامات تجاه الدولة." },
            { term: "الكونية (Cosmopolitanism)", def: "الانتماء للإنسانية جمعاء قبل الانتماء لدولة معينة، وتعتبر تحدياً رئيسياً للتربية في عصر العولمة." },
            { term: "المنهج الخفي", def: "القيم والاتجاهات التي تُنقل للطلاب بطرق غير مباشرة في المدرسة كنمط علاقة المعلم بالتلميذ وتنظيم الفضاء." },
            { term: "المواطنة الناقدة", def: "مستوى متقدم من المواطنة يمتلك فيه الفرد مهارات تحليلية لنقد المؤسسات بهدف تطويرها من الداخل." },
            { term: "الاغتراب الوطني", def: "الشعور بعدم الانتماء للوطن والنفور من مؤسساته، ويتخذ أشكالاً عاطفية ومعرفية وسلوكية ومكانية." }
        ];

        vocab.forEach(item => {
            const card = document.createElement('div');
            card.className = 'flashcard';
            card.innerHTML = `
                <div class="flashcard-inner">
                    <div class="flashcard-front">${item.term}</div>
                    <div class="flashcard-back">${item.def}</div>
                </div>
            `;
            card.addEventListener('click', () => {
                card.classList.toggle('flipped');
            });
            flashcardsContainer.appendChild(card);
        });
    }

    /* ==========================================================================
       Module 2: Context Matcher (simulator.html)
       ========================================================================== */
    const matcherContainer = document.getElementById('matcher-container');
    if (matcherContainer) {
        const matcherData = [
            { id: "au", context: "السياق الأسترالي", desc: "المواطن الناقد: التفكير المستقل، احترام الاختلاف، وامتلاك مهارات تحليلية لتطوير المؤسسات من الداخل." },
            { id: "cn", context: "السياق الصيني", desc: "المواطن المتناغم: احترام السلطة، الانضباط الاجتماعي، والتوفيق بين القيم التقليدية والولاء الوطني." },
            { id: "ar", context: "السياق العربي/الجزائري", desc: "النموذج التوفيقي: يجمع بين البعد القيمي الإسلامي، والانتماء القومي الأمازيغي، ومبادئ الديمقراطية المعاصرة." }
        ];

        let selectedContext = null;
        let selectedDesc = null;
        let matchesFound = 0;

        const contextsCol = document.getElementById('contexts-col');
        const definitionsCol = document.getElementById('definitions-col');
        const resetBtn = document.getElementById('reset-matcher');

        function shuffle(array) {
            return array.sort(() => Math.random() - 0.5);
        }

        function initMatcher() {
            contextsCol.innerHTML = '';
            definitionsCol.innerHTML = '';
            selectedContext = null;
            selectedDesc = null;
            matchesFound = 0;

            const shuffledContexts = shuffle([...matcherData]);
            const shuffledDescs = shuffle([...matcherData]);

            shuffledContexts.forEach(item => {
                const div = document.createElement('div');
                div.className = 'match-item context-item';
                div.textContent = item.context;
                div.dataset.id = item.id;
                div.addEventListener('click', () => handleMatchSelection(div, 'context'));
                contextsCol.appendChild(div);
            });

            shuffledDescs.forEach(item => {
                const div = document.createElement('div');
                div.className = 'match-item desc-item';
                div.textContent = item.desc;
                div.dataset.id = item.id;
                div.addEventListener('click', () => handleMatchSelection(div, 'desc'));
                definitionsCol.appendChild(div);
            });
        }

        function handleMatchSelection(el, type) {
            if (el.classList.contains('correct')) return;

            if (type === 'context') {
                document.querySelectorAll('.context-item').forEach(i => i.classList.remove('selected'));
                el.classList.add('selected');
                selectedContext = el;
            } else {
                document.querySelectorAll('.desc-item').forEach(i => i.classList.remove('selected'));
                el.classList.add('selected');
                selectedDesc = el;
            }

            if (selectedContext && selectedDesc) checkMatch();
        }

        function checkMatch() {
            const ctx = selectedContext;
            const desc = selectedDesc;

            if (ctx.dataset.id === desc.dataset.id) {
                // Correct Match
                ctx.className = 'match-item context-item correct';
                desc.className = 'match-item desc-item correct';
                matchesFound++;
            } else {
                // Incorrect Match (Uses Teal/Blue NO RED)
                ctx.classList.add('incorrect');
                desc.classList.add('incorrect');
                setTimeout(() => {
                    ctx.classList.remove('incorrect', 'selected');
                    desc.classList.remove('incorrect', 'selected');
                }, 1000);
            }
            selectedContext = null;
            selectedDesc = null;
        }

        resetBtn.addEventListener('click', initMatcher);
        initMatcher();
    }

    /* ==========================================================================
       Module 3: Real-Life Mobilization Simulator (simulator.html)
       ========================================================================== */
    const simulatorContainer = document.getElementById('simulator-container');
    if (simulatorContainer) {
        const scenarios = [
            {
                title: "التجربة الأولى: ثورة التحرير الجزائرية (1954-1962)",
                desc: "واجهت الجزائر استعماراً استيطانياً يمتلك تفوقاً عسكرياً هائلاً، مما استدعى تعبئة شاملة لضمان صمود الجبهة الداخلية.",
                question: "بناءً على دروس التعبئة العامة، ما هو العنصر الاستراتيجي الأبرز الذي حقق صمود الجبهة الداخلية؟",
                options: [
                    "الاعتماد الحصري على التمويل الخارجي وتجنب إشراك المدنيين.",
                    "تجاوز التنظيمات الرسمية لتشمل الأسرة الجزائرية كعنصر أساسي للدعم والصمود أمام الإبادة الجماعية.",
                    "تبني مفاهيم المواطنة الكونية لتسهيل المفاوضات الدولية."
                ],
                correctIndex: 1,
                feedbackCorrect: "تحليل دقيق! تجاوزت التعبئة في الثورة الجزائرية الإطارات التقليدية؛ فصارت الأسرة الجزائرية (بنسائها وشيوخها وأطفالها) النواة الصلبة التي قادت المجهود المدني وتحملت التضحيات بقناعة مطلقة بالعدالة.",
                feedbackIncorrect: "تحليل غير موفق. الثورة لم تعتمد حصرياً على الخارج ولم تتبن الكونية، بل ارتكزت بقوة على التعبئة الشعبية الداخلية للأسرة الجزائرية رغم وحشية الاستعمار."
            },
            {
                title: "التجربة الثانية: الصين وجائحة كورونا (2020-2022)",
                desc: "في مواجهة أزمة صحية خانقة كادت أن تعصف بالاقتصاد، أدارت الصين التعبئة العامة بأسلوب مختلف.",
                question: "حسب النظريات الأكاديمية للمواطنة، ما هي العوامل التي أسست لنجاح التعبئة الصينية؟",
                options: [
                    "اللامركزية المطلقة وترك المبادرة للجمعيات المستقلة.",
                    "ثقة المواطنين العالية في مؤسسات الدولة، والانضباط الشعبي المدعوم بتكنولوجيا تحليل البيانات والتتبع.",
                    "التركيز على المواطنة الناقدة التي سمحت للجمهور بنقد القرارات الصحية علناً لتقويمها."
                ],
                correctIndex: 1,
                feedbackCorrect: "إجابة صحيحة. يمثل الانضباط الشعبي وثقة المواطن في القيادة المركزية جوهر 'المواطن المتناغم' في الصين، مدعوماً ببنية تكنولوجية قوية لتسهيل التعبئة.",
                feedbackIncorrect: "خاطئ. النموذج الصيني في التعبئة لم يعتمد على اللامركزية أو المواطنة الناقدة، بل ارتكز على القيادة المركزية الصارمة والانضباط المجتمعي الشديد."
            },
            {
                title: "التجربة الثالثة: أوكرانيا والحرب مع روسيا (2022-الحاضر)",
                desc: "تتعرض الجبهة الداخلية لضغط هائل ليس فقط عسكرياً، بل عبر حرب معلومات تستهدف تفكيك الهوية الوطنية.",
                question: "ما هي الاستراتيجية الإعلامية والسياسية الأبرز التي ضمنت تماسك الجبهة الداخلية؟",
                options: [
                    "الإدارة الاستباقية للسردية والتواصل المستمر للقيادة السياسية لتوحيد الهوية لمواجهة التهديد الخارجي.",
                    "تطبيق الانعزال التام عن الإعلام الرقمي لمنع تفشي الأخبار الكاذبة.",
                    "تحجيم دور العمل التطوعي المدني لصالح الجيش النظامي حصراً."
                ],
                correctIndex: 0,
                feedbackCorrect: "ممتاز. التواصل المستمر للرئيس وتوظيف الإعلام الرقمي لاستباق السرديات شكّل محركاً حاسماً لتوحيد الهوية وتحفيز التطوع المدني لدعم المجهود الحربي.",
                feedbackIncorrect: "تحليل خاطئ. في العصر الرقمي، الانعزال غير ممكن. القيادة الأوكرانية اعتمدت بشدة على التواصل الرقمي الاستباقي وتعبئة المتطوعين المدنيين."
            }
        ];

        let currentScenario = 0;
        let isAnswered = false;

        const titleEl = document.getElementById('sim-title');
        const descEl = document.getElementById('sim-desc');
        const questionEl = document.getElementById('sim-question');
        const optionsContainer = document.getElementById('sim-options');
        const feedbackEl = document.getElementById('sim-feedback');
        const nextBtn = document.getElementById('sim-next-btn');

        function loadScenario(index) {
            isAnswered = false;
            const sc = scenarios[index];
            titleEl.textContent = sc.title;
            descEl.textContent = sc.desc;
            questionEl.textContent = sc.question;
            
            optionsContainer.innerHTML = '';
            feedbackEl.className = 'sim-feedback hidden';
            nextBtn.classList.add('hidden');

            sc.options.forEach((optText, i) => {
                const li = document.createElement('li');
                li.className = 'sim-option';
                li.textContent = optText;
                li.addEventListener('click', () => handleSimAnswer(i, li, sc));
                optionsContainer.appendChild(li);
            });
        }

        function handleSimAnswer(selectedIndex, clickedLi, sc) {
            if (isAnswered) return;
            isAnswered = true;

            // Disable all options
            Array.from(optionsContainer.children).forEach(li => {
                li.style.pointerEvents = 'none';
                li.style.opacity = '0.7';
            });
            clickedLi.style.opacity = '1';

            if (selectedIndex === sc.correctIndex) {
                clickedLi.style.backgroundColor = 'var(--color-light-green)';
                clickedLi.style.borderColor = 'var(--color-primary-green)';
                
                feedbackEl.textContent = sc.feedbackCorrect;
                feedbackEl.className = 'sim-feedback correct';
            } else {
                // Incorrect logic using Teal/Blue (Strictly NO RED)
                clickedLi.style.backgroundColor = 'var(--color-light-teal)';
                clickedLi.style.borderColor = 'var(--color-dark-teal)';
                clickedLi.style.color = 'var(--color-dark-teal)';
                
                feedbackEl.textContent = sc.feedbackIncorrect;
                feedbackEl.className = 'sim-feedback incorrect';
                
                // Highlight the correct one
                const correctLi = optionsContainer.children[sc.correctIndex];
                correctLi.style.backgroundColor = 'var(--color-light-green)';
                correctLi.style.borderColor = 'var(--color-primary-green)';
                correctLi.style.opacity = '1';
            }

            nextBtn.classList.remove('hidden');
            if (currentScenario === scenarios.length - 1) {
                nextBtn.textContent = "إعادة المحاكاة من البداية";
            } else {
                nextBtn.textContent = "السيناريو التالي";
            }
        }

        nextBtn.addEventListener('click', () => {
            if (currentScenario < scenarios.length - 1) {
                currentScenario++;
            } else {
                currentScenario = 0;
            }
            loadScenario(currentScenario);
        });

        // Initialize Simulator
        loadScenario(currentScenario);
    }
});