/**
 * منصة المراجعة الأكاديمية: الوطنية والمواطنة
 * ملف الجافاسكريبت الشامل (script.js)
 * يتضمن: تفاعلات البطاقات، محرك البحث، لعبة المطابقة المُحدثة، ومحاكي الأزمات.
 */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================================================
       1. محرك البحث الذكي (مخصص لصفحة index.html)
       ========================================================================== */
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        const categorySections = document.querySelectorAll('.category-section');
        const noResultsMsg = document.getElementById('noResults');

        searchInput.addEventListener('keyup', function() {
            const query = this.value.toLowerCase().trim();
            let anyCardVisibleOverall = false;

            categorySections.forEach(section => {
                const cardsInSection = section.querySelectorAll('.concept-card');
                let anyCardVisibleInSection = false;

                cardsInSection.forEach(card => {
                    const cardText = card.textContent.toLowerCase();
                    if (cardText.includes(query)) {
                        card.style.display = 'flex';
                        anyCardVisibleInSection = true;
                        anyCardVisibleOverall = true;
                    } else {
                        card.style.display = 'none';
                    }
                });

                // إخفاء القسم بالكامل إذا لم تكن هناك أي بطاقة مطابقة داخله
                section.style.display = anyCardVisibleInSection ? 'block' : 'none';
            });

            // إظهار رسالة "لا توجد نتائج"
            if (noResultsMsg) {
                noResultsMsg.style.display = anyCardVisibleOverall ? 'none' : 'block';
            }
        });
    }

    /* ==========================================================================
       2. تفاعل بطاقات الذاكرة (Flashcards) (في صفحة simulator.html و index.html)
       ========================================================================== */
    const flashcards = document.querySelectorAll('.flashcard');
    flashcards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });

    /* ==========================================================================
       3. لعبة المطابقة: السياقات والأمثلة (مخصصة لصفحة simulator.html)
       (تم إصلاح الخلل: الإجابة الخاطئة تظهر بلون مختلف وتُلغى بشكل صحيح)
       ========================================================================== */
    const matcherLeftCol = document.getElementById('matcher-left');
    const matcherRightCol = document.getElementById('matcher-right');
    const resetMatcherBtn = document.getElementById('reset-matcher');

    if (matcherLeftCol && matcherRightCol) {
        // بيانات اللعبة (12 حالة تطبيقية)
        const matcherData = [
            { id: "1", left: "مشاركة الأسرة في جني الزيتون أو تنظيف الحي (التويزة)", right: "التنشئة الأسرية الضمنية (النمذجة السلوكية)" },
            { id: "2", left: "رفع العلم وإنشاد قسماً يومياً بالمدارس الجزائرية", right: "المنهج الخفي (الطقوس لترسيخ هيبة الدولة)" },
            { id: "3", left: "النوادي العلمية والانتخابات الطلابية في الجامعة", right: "التدريب الديمقراطي والمواطنة الناقدة" },
            { id: "4", left: "التضامن الرقمي والقوافل أثناء حرائق غابات تيزي وزو", right: "التعبئة الرقمية والتماسك المجتمعي" },
            { id: "5", left: "انغلاق الشباب في مجموعات تتبادل نفس الآراء السلبية عبر فيسبوك", right: "غرف الصدى (Echo Chambers) والاستقطاب" },
            { id: "6", left: "التفاف الشعب الجزائري حول أسرته إبان الثورة التحريرية", right: "التعبئة العامة وتجاوز التنظيمات الرسمية" },
            { id: "7", left: "استخدام الصين لتطبيقات التتبع الصحي بانضباط شعبي", right: "نموذج المواطن المتناغم والثقة المؤسسية" },
            { id: "8", left: "تواصل القيادة الأوكرانية يومياً عبر وسائل التواصل الاجتماعي", right: "إدارة السردية الاستباقية في الحروب الحديثة" },
            { id: "9", left: "هجرة الأطباء والمهندسين (نزيف الأدمغة)", right: "الاغتراب المكاني وغياب البيئة الحاضنة" },
            { id: "10", left: "التهرب الضريبي وتوسع اقتصاد الظل والموازي", right: "الاغتراب الاقتصادي (تمرد على العقد الاجتماعي)" },
            { id: "11", left: "عزوف الشباب عن المشاركة في الانتخابات المحلية", right: "سياسة الكراسي (Attentisme) وغياب الثقة" },
            { id: "12", left: "إطلاق أسماء الشهداء على الثانويات والمرافق العامة", right: "التنشئة الصريحة وتخليد الذاكرة الجمعية" }
        ];

        let selectedLeft = null;
        let selectedRight = null;
        let isMatching = false; // متغير لمنع النقر العشوائي أثناء تقييم الإجابة

        // دالة لخلط المصفوفة عشوائياً
        function shuffleArray(array) {
            return [...array].sort(() => Math.random() - 0.5);
        }

        // دالة تهيئة اللعبة ورسم البطاقات
        function initMatcher() {
            matcherLeftCol.innerHTML = '';
            matcherRightCol.innerHTML = '';
            
            selectedLeft = null;
            selectedRight = null;
            isMatching = false;

            const shuffledLeft = shuffleArray(matcherData);
            const shuffledRight = shuffleArray(matcherData);

            shuffledLeft.forEach(item => {
                const div = document.createElement('div');
                div.className = 'match-item item-left';
                div.textContent = item.left;
                div.dataset.id = item.id;
                div.addEventListener('click', () => handleMatchSelect(div, 'left'));
                matcherLeftCol.appendChild(div);
            });

            shuffledRight.forEach(item => {
                const div = document.createElement('div');
                div.className = 'match-item item-right';
                div.textContent = item.right;
                div.dataset.id = item.id;
                div.addEventListener('click', () => handleMatchSelect(div, 'right'));
                matcherRightCol.appendChild(div);
            });
        }

        // دالة معالجة اختيار البطاقات
        function handleMatchSelect(element, side) {
            // منع النقر إذا كانت اللعبة قيد التقييم أو إذا كانت البطاقة قد حُلت مسبقاً
            if (isMatching || element.classList.contains('correct')) return;

            if (side === 'left') {
                if (selectedLeft) selectedLeft.classList.remove('selected');
                element.classList.add('selected');
                selectedLeft = element;
            } else {
                if (selectedRight) selectedRight.classList.remove('selected');
                element.classList.add('selected');
                selectedRight = element;
            }

            // إذا تم اختيار بطاقة من كلا الجانبين
            if (selectedLeft && selectedRight) {
                isMatching = true; // قفل اللوحة مؤقتاً

                if (selectedLeft.dataset.id === selectedRight.dataset.id) {
                    // إجابة صحيحة: تطبيق اللون الأخضر
                    selectedLeft.classList.remove('selected');
                    selectedRight.classList.remove('selected');
                    
                    selectedLeft.classList.add('correct');
                    selectedRight.classList.add('correct');
                    
                    // تصفير المتغيرات وفتح اللوحة فوراً
                    selectedLeft = null;
                    selectedRight = null;
                    isMatching = false;
                } else {
                    // إجابة خاطئة: تطبيق اللون الأزرق/المائل للأخضر (دون استخدام الأحمر)
                    selectedLeft.classList.remove('selected');
                    selectedRight.classList.remove('selected');

                    selectedLeft.classList.add('incorrect');
                    selectedRight.classList.add('incorrect');

                    // إزالة التأثير الخاطئ بعد 1 ثانية وتفريغ الاختيارات
                    setTimeout(() => {
                        selectedLeft.classList.remove('incorrect');
                        selectedRight.classList.remove('incorrect');
                        
                        selectedLeft = null;
                        selectedRight = null;
                        isMatching = false; // فتح اللوحة من جديد
                    }, 1000);
                }
            }
        }

        if (resetMatcherBtn) {
            resetMatcherBtn.addEventListener('click', initMatcher);
        }
        
        initMatcher(); // تشغيل اللعبة عند تحميل الصفحة
    }

    /* ==========================================================================
       4. محاكي الأزمات والتحليل (Quiz) (مخصص لصفحة simulator.html)
       ========================================================================== */
    const quizOptionsContainer = document.getElementById('quiz-options-container');
    
    if (quizOptionsContainer) {
        let currentQuizIndex = 0;
        let quizAnswered = false;

        const qCounter = document.getElementById('quiz-counter');
        const qText = document.getElementById('quiz-q-text');
        const qFeedback = document.getElementById('quiz-feedback');
        const qNextBtn = document.getElementById('quiz-next-btn');

        // بيانات الاختبار التفاعلي (10 أسئلة متقدمة)
        const quizData = [
            {
                q: "ما هو الفارق الجوهري بين (الوطنية) و (المواطنة) من الناحية الأكاديمية؟",
                options: [
                    "الوطنية تركز على الانتماء العاطفي والوجداني، بينما المواطنة هي علاقة قانونية وسياسية وحقوقية.",
                    "لا يوجد فرق، كلاهما مصطلحان مترادفان تماماً في العلوم السياسية.",
                    "المواطنة تخص المجتمعات القديمة، والوطنية ظهرت في العصر الرقمي فقط."
                ],
                c: 0,
                f: "صحيح. الوطنية (Patriotism) تعكس التعلق الوجداني، في حين أن المواطنة (Citizenship) تتطلب إطاراً قانونياً ومؤسساتياً يحدد الحقوق والواجبات."
            },
            {
                q: "كيف يساهم (المنهج الخفي) في المدرسة في بناء الصورة الذهنية عن الوطن؟",
                options: [
                    "عبر تدريس مواد التاريخ والجغرافيا بطريقة مباشرة وحفظ التواريخ.",
                    "عبر تقليل الأنشطة اللاصفية والتركيز على الاختبارات الكتابية فقط.",
                    "من خلال الممارسات غير المباشرة كالفضاء المدرسي، الطقوس (كرفع العلم)، والعلاقة بين المعلم والتلميذ."
                ],
                c: 2,
                f: "ممتاز. المنهج الخفي (Hidden Curriculum) يُعنى بالقيم والاتجاهات التي تُنقل للطالب يومياً بطريقة غير صريحة وتؤثر في لاوعيه."
            },
            {
                q: "ماذا يُقصد بمفهوم (المواطنة الناقدة) كهدف أسمى للمرحلة الجامعية؟",
                options: [
                    "تذمر الطالب السلبي من كل السياسات الحكومية.",
                    "امتلاك الطالب لمهارات تحليلية لتفكيك الخطاب ونقد المؤسسات بهدف تطويرها من الداخل.",
                    "الانقياد الأعمى والولاء التلقائي للمؤسسات دون أي نقاش."
                ],
                c: 1,
                f: "إجابة دقيقة. المواطنة الناقدة (Critical Citizenship) تنقل الطالب من التلقي السلبي إلى المشاركة الإيجابية البناءة في إصلاح مجتمعه."
            },
            {
                q: "ما هي أبرز مخاطر (غرف الصدى) في الفضاء الرقمي على الجبهة الداخلية؟",
                options: [
                    "تزيد من التنوع الفكري والثقافي وتسهل الحوار بين فئات المجتمع.",
                    "تقضي على الأخبار الكاذبة تماماً برفع مستوى الكفاءة الإعلامية.",
                    "تعزل الأفراد في بيئات تؤكد قناعاتهم السابقة فقط، مما يعزز الاستقطاب الأيديولوجي ويرفض الرأي الآخر."
                ],
                c: 2,
                f: "صحيح. غرف الصدى (Echo Chambers) تمنع التفكير النقدي وتخلق حالة من الانقسام المجتمعي بسبب الانغلاق على نفس الآراء."
            },
            {
                q: "وفقاً للتحليل الأكاديمي، ما هو (الاغتراب السلوكي)؟",
                options: [
                    "العزوف عن المشاركة في الحياة العامة، كـ (سياسة الكراسي الشاغرة) في الانتخابات والتهرب الضريبي.",
                    "الاعتقاد الذهني بأن مؤسسات الدولة فاسدة ومتخلفة.",
                    "الرغبة الدائمة في الهجرة والسفر إلى الخارج."
                ],
                c: 0,
                f: "إجابة صحيحة. الاغتراب السلوكي يتجلى في أفعال وممارسات ملموسة كالانسحاب من الفضاء العام والتمرد على العقد الاجتماعي."
            },
            {
                q: "لماذا تُعتبر التعبئة العامة في الثورة التحريرية الجزائرية (1954-1962) نموذجاً استثنائياً؟",
                options: [
                    "لأنها اعتمدت حصرياً على الدعم والتمويل الخارجي فقط.",
                    "لأنها تجاوزت التنظيمات الرسمية وجعلت من (الأسرة الجزائرية) بكامل أفرادها النواة الصلبة لتحمل التضحيات.",
                    "لأنها تبنت النموذج الليبرالي الذي يركز على الحقوق الفردية أثناء الحرب."
                ],
                c: 1,
                f: "دقيق. الجبهة الداخلية في الجزائر صمدت بفضل التعبئة المجتمعية الشاملة، حيث تحولت الأسرة بأكملها إلى منظومة متكاملة للمقاومة والإمداد."
            },
            {
                q: "يعتبر (النموذج الجمهوري) في التربية على المواطنة مختلفاً عن الليبرالي لأنه يركز بشكل أساسي على:",
                options: [
                    "الفعالية المجتمعية، الفضيلة المدنية، والالتزام بالصالح العام قبل المصالح الخاصة.",
                    "الحقوق المدنية للفرد وحريته المطلقة فوق كل اعتبار مجتمعي.",
                    "إلغاء مفهوم الدولة القومية لصالح الانفتاح التام على العولمة."
                ],
                c: 0,
                f: "صحيح. النموذج الجمهوري (أو الجماعاتي) يركز بقوة على التماسك الاجتماعي وأداء الواجبات كخدمة المجتمع كأساس للمواطنة."
            },
            {
                q: "كيف ينعكس (النموذج التوفيقي Syncretic) على المواطن في السياق الجزائري والعربي؟",
                options: [
                    "يرفض المعاصرة كلياً ويتمسك فقط بالتقاليد بعيداً عن التطور.",
                    "يطبق النموذج الغربي بحذافيره ويتخلى عن الخصوصية الثقافية.",
                    "يدمج بين البعد القيمي (الإسلامي/القومي) والبعد المعاصر (دولة القانون ومبادئ حقوق الإنسان)."
                ],
                c: 2,
                f: "ممتاز. يعكس هذا النموذج خصوصية المجتمع الجزائري الذي يزاوج بين الأصالة (الهوية والقيم) والمعاصرة (الآليات الديمقراطية الحديثة)."
            },
            {
                q: "من معايير التعبئة الناجحة للأزمات وجود (سردية مقنعة). ماذا يعني ذلك إجرائياً؟",
                options: [
                    "استخدام القوة العسكرية والترهيب لإجبار المواطنين على الانضباط الصارم.",
                    "بناء قصة وطنية تواصلية وصادقة، تلهم المجتمع للتوحد طوعياً خلف القيادة لمواجهة التهديد.",
                    "الاعتماد على إخفاء الحقائق والتعتيم الإعلامي بحجة منع الهلع."
                ],
                c: 1,
                f: "صحيح. السردية المقنعة والشفافة توفر (الشرعية الأخلاقية) التي تدفع المواطنين للانضباط التطوعي (كفترة جائحة كورونا أو الأزمات الأمنية)."
            },
            {
                q: "ما هو الهدف من تطبيق استراتيجية (المشاريع المجتمعية - Service Learning) في الجامعة؟",
                options: [
                    "تحويل الجامعة إلى مؤسسة ربحية تقدم خدمات استشارية مدفوعة الأجر.",
                    "تخفيف العبء الأكاديمي عن الطلبة عبر الرحلات السياحية.",
                    "دمج العمل التطوعي الميداني في متطلبات المادة لربط المعرفة الأكاديمية بخدمة قضايا المجتمع المحلي."
                ],
                c: 2,
                f: "إجابة موفقة. المشاريع المجتمعية تقوي الانتماء وتكسر حاجز الاغتراب، حيث يصبح الطالب شريكاً فعلياً في تقديم حلول لمحيطه."
            }
        ];

        // دالة تهيئة السؤال
        function loadQuiz() {
            quizAnswered = false;
            qFeedback.style.display = 'none';
            qNextBtn.style.display = 'none';
            quizOptionsContainer.innerHTML = '';
            
            const q = quizData[currentQuizIndex];
            qCounter.textContent = `السؤال ${currentQuizIndex + 1} من ${quizData.length}`;
            qText.textContent = q.q;

            q.options.forEach((optText, index) => {
                const btn = document.createElement('div');
                btn.className = 'quiz-option';
                btn.textContent = optText;
                btn.addEventListener('click', () => handleQuizAnswer(index, btn, q));
                quizOptionsContainer.appendChild(btn);
            });
        }

        // دالة معالجة اختيار الإجابة
        function handleQuizAnswer(selectedIndex, clickedBtn, q) {
            if (quizAnswered) return;
            quizAnswered = true;

            const allOptions = quizOptionsContainer.querySelectorAll('.quiz-option');
            
            // تعطيل جميع الأزرار بعد الاختيار
            allOptions.forEach(opt => opt.classList.add('disabled'));
            clickedBtn.style.opacity = '1';

            if (selectedIndex === q.c) {
                // إجابة صحيحة (تطبيق اللون الأخضر)
                clickedBtn.style.backgroundColor = 'var(--color-light-green)';
                clickedBtn.style.borderColor = 'var(--color-primary-green)';
                qFeedback.textContent = q.f;
                qFeedback.className = 'quiz-feedback correct';
            } else {
                // إجابة خاطئة (تطبيق اللون الأزرق المائل للأخضر، دون الأحمر)
                clickedBtn.style.backgroundColor = 'var(--color-light-teal)';
                clickedBtn.style.borderColor = 'var(--color-dark-teal)';
                clickedBtn.style.color = 'var(--color-dark-teal)';
                qFeedback.textContent = "إجابة غير دقيقة. " + q.f;
                qFeedback.className = 'quiz-feedback incorrect';
                
                // إبراز الإجابة الصحيحة باللون الأخضر
                allOptions[q.c].style.backgroundColor = 'var(--color-light-green)';
                allOptions[q.c].style.borderColor = 'var(--color-primary-green)';
                allOptions[q.c].style.opacity = '1';
            }

            // إظهار زر "السؤال التالي"
            qNextBtn.style.display = 'inline-block';
            if (currentQuizIndex === quizData.length - 1) {
                qNextBtn.textContent = "إنهاء الاختبار وإعادة المحاكاة";
            } else {
                qNextBtn.innerHTML = "السؤال التالي &#8592;";
            }
        }

        // حدث النقر على زر الانتقال للسؤال التالي
        if (qNextBtn) {
            qNextBtn.addEventListener('click', () => {
                if (currentQuizIndex < quizData.length - 1) {
                    currentQuizIndex++;
                } else {
                    currentQuizIndex = 0; // إعادة الاختبار من البداية
                }
                loadQuiz();
            });
        }

        loadQuiz(); // تشغيل الاختبار عند تحميل الصفحة
    }

});
