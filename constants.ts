import { Question, QuestionCategory, Difficulty, LibraryResource } from './types';

export const APP_NAME = "مبدعتي لين";
export const DESIGNER_NAME = "المصمم: أحمد (والد لين)";

export const LIBRARY_RESOURCES: LibraryResource[] = [
  { 
    id: 'res1',
    type: 'doc', 
    title: 'قوانين الحركة والسرعة', 
    color: 'bg-red-500',
    content: `
      <h3 class="font-bold text-lg mb-2">أساسيات السرعة:</h3>
      <p>السرعة = المسافة ÷ الزمن</p>
      <p class="mb-4">تذكري مثلث السرعة: (المسافة في الأعلى، السرعة والزمن في الأسفل).</p>
      
      <h3 class="font-bold text-lg mb-2">السقوط الحر:</h3>
      <p>جميع الأجسام تسقط بنفس التسارع بغض النظر عن كتلتها (بإهمال مقاومة الهواء).</p>
      <p>تسارع الجاذبية الأرضية ≈ 9.8 م/ث².</p>
      <hr class="my-4"/>
      <p class="text-sm"><strong>تلميح:</strong> في مسائل الرسم البياني (المسافة-الزمن)، الميل يمثل السرعة.</p>
    `
  },
  { 
    id: 'res2', 
    type: 'image', 
    title: 'استراتيجيات الاستدلال المكاني', 
    color: 'bg-blue-500',
    content: `
      <h3 class="font-bold text-lg mb-2">كيف تحلين مسائل الأشكال؟</h3>
      <ul class="list-disc list-inside space-y-2">
        <li>ابحثي عن <strong>الدوران</strong>: هل الشكل يدور 90 درجة (ربع دائرة)؟</li>
        <li>ابحثي عن <strong>التناظر</strong>: هل هو انعكاس في مرآة أفقية أم عمودية؟</li>
        <li>ابحثي عن <strong>عدد الأضلاع</strong>: هل يزيد أم ينقص بنمط ثابت؟</li>
        <li><strong>الألوان:</strong> هل تتبادل الألوان أماكنها؟</li>
      </ul>
      <p class="mt-4 text-sm text-gray-500">نصيحة: ارسمي الشكل في الهواء بإصبعك لتتخيلي الحركة، أو قومي بتدوير ورقة الاختبار فعلياً.</p>
    `
  },
  { 
    id: 'res3', 
    type: 'doc', 
    title: 'العلاقات اللغوية', 
    color: 'bg-green-500',
    content: `
      <h3 class="font-bold text-lg mb-2">أنواع العلاقات (التناظر اللفظي):</h3>
      <div class="grid grid-cols-1 gap-2">
        <div class="bg-white p-2 rounded border"><strong>تضاد:</strong> (أبيض : أسود) - عكس بعض.</div>
        <div class="bg-white p-2 rounded border"><strong>ترادف:</strong> (فرح : سرور) - نفس المعنى.</div>
        <div class="bg-white p-2 rounded border"><strong>جزء من كل:</strong> (غرفة : منزل) - الغرفة جزء من البيت.</div>
        <div class="bg-white p-2 rounded border"><strong>أداة ووظيفتها:</strong> (سكين : قطع) - السكين يستخدم للقطع.</div>
        <div class="bg-white p-2 rounded border"><strong>مصدر ونتيجته:</strong> (نار : حرارة).</div>
      </div>
      <p class="mt-4"><strong>الاستراتيجية الذهبية:</strong> ضعي الكلمتين في جملة مفيدة بسيطة، وطبقي نفس الجملة على الخيارات.</p>
    `
  },
  { 
    id: 'res4', 
    type: 'doc', 
    title: 'نصائح ليلة الاختبار', 
    color: 'bg-yellow-500',
    content: `
      <h3 class="font-bold text-lg mb-2">قائمة التحقق قبل الاختبار:</h3>
      <ol class="list-decimal list-inside space-y-2">
        <li><strong>النوم:</strong> نامي مبكراً (8 ساعات على الأقل) لتركيز العقل.</li>
        <li><strong>الغذاء:</strong> تناولي إفطاراً صحياً يحتوي على سكريات طبيعية (تمر، فواكه) وشرب الماء.</li>
        <li><strong>الأدوات:</strong> تجهيز قلمين رصاص وممحاة وبراية من الليل.</li>
        <li><strong>النفسية:</strong> الثقة بالنفس: أنتِ مبدعة، تدربتي جيداً، وقادرة على الإنجاز!</li>
      </ol>
      <p class="mt-4 text-center font-bold text-primary">بالتوفيق يا بطلة! ❤️</p>
    `
  },
  {
    id: 'res5',
    type: 'pdf',
    title: 'العمليات الحسابية الذهنية',
    color: 'bg-purple-500',
    content: `
      <h3 class="font-bold text-lg mb-2">حيل للضرب والقسمة السريعة:</h3>
      <ul class="list-disc list-inside space-y-2">
        <li><strong>الضرب في 11:</strong> نجمع الرقمين ونضعهما في المنتصف (11 × 13 -> 1+3=4 -> 143).</li>
        <li><strong>القسمة على 5:</strong> اضربي العدد في 2 ثم احذفي صفراً أو حركي الفاصلة (120 ÷ 5 -> 120×2=240 -> 24).</li>
        <li><strong>الضرب في 9:</strong> استخدمي أصابع اليد (استراتيجية الأصابع).</li>
      </ul>
    `
  },
  {
    id: 'res6',
    type: 'doc',
    title: 'المنطق والاستدلال (جديد)',
    color: 'bg-indigo-500',
    content: `
      <h3 class="font-bold text-lg mb-2">كيف تحلين ألغاز الترتيب؟</h3>
      <p>مثال: أحمد أطول من علي، وعلي أطول من سعد.</p>
      <ul class="list-disc list-inside space-y-2 mt-2">
        <li>ارسمي خطاً عمودياً وضعي الأسماء عليه (الأطول في الأعلى).</li>
        <li>استخدمي الرموز (> و <) لتبسيط الجمل.</li>
        <li>لا تعتمدي على الذاكرة، الورقة والقلم هما سلاحك!</li>
      </ul>
    `
  },
  {
    id: 'res7',
    type: 'image',
    title: 'التفكير الإبداعي (SCAMPER)',
    color: 'bg-pink-500',
    content: `
      <h3 class="font-bold text-lg mb-2">استراتيجية سكامبر لتوليد الأفكار:</h3>
      <p>تستخدم لحل مشكلات المرونة العقلية:</p>
      <ul class="list-disc list-inside space-y-2 text-sm mt-2">
        <li><strong>S</strong> - Substitute (بدّل): هل يمكن استبدال جزء؟</li>
        <li><strong>C</strong> - Combine (اجمع): هل يمكن دمج فكرتين؟</li>
        <li><strong>A</strong> - Adapt (كيّف): هل يمكن تعديله ليناسب غرضاً آخر؟</li>
        <li><strong>M</strong> - Modify (عدّل): كبّر، صغّر، غيّر اللون.</li>
        <li><strong>P</strong> - Put to other use (استخدم في غرض آخر).</li>
        <li><strong>E</strong> - Eliminate (احذف): ماذا لو أزلنا هذا الجزء؟</li>
        <li><strong>R</strong> - Reverse (اعكس): ماذا لو قلبنا الترتيب؟</li>
      </ul>
    `
  }
];

export const MOCK_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "تقف لين عند نقطة A، والنقطة B على بعد 12 متر شمالاً منها. إذا تحركت لين 5 أمتار شرقاً ثم 12 متراً شمالاً، فما المسافة (بالمتر) بين موقعها الحالي والنقطة B؟",
    category: QuestionCategory.MATHEMATICAL,
    difficulty: Difficulty.MEDIUM,
    choices: ["5", "13", "12", "17"],
    correctIndex: 0, // 5
    explanations: {
      scenario1_simple: "لين تحركت 5 م شرقاً، فنقطة B لا تزال 0 م شرقاً بالنسبة لـ A. باتجاه الشمال كلاهما 12 م شمالاً. المسافة بينهما هي الفرق الأفقي فقط.",
      scenario2_advanced: "بالنظر لإحداثيات ديكارتية: A=(0,0), B=(0,12). لين الجديدة = (5, 12). المسافة = فرق السينات = 5.",
      scenario3_visual: "تخيلي مستطيلاً. أنت مشيت الضلع السفلي والضلع الأيمن. صديقتك عند الزاوية اليسرى العليا. المسافة بينك وبينها هي الضلع العلوي."
    },
    eliminationHint: "استبعدي الخيارات الكبيرة مثل 13 و 17 لأن الحركة كانت موازية للشمال، لذا المسافة هي الإزاحة الشرقية فقط."
  },
  {
    id: 2,
    text: "سار الكلب بسرعة بينما كانت الطيور تحلق ببطء. أي جملة تلخص التباين بين الفاعلين؟",
    category: QuestionCategory.LINGUISTIC,
    difficulty: Difficulty.EASY,
    choices: ["الطيور أسرع من الكلب", "الكلب أسرع من الطيور", "الكلب والطيور لهما نفس السرعة", "لا يمكن معرفة السرعة"],
    correctIndex: 1,
    explanations: {
      scenario1_simple: "كلمة 'سرعة' للكلب و 'بطء' للطيور تعني الكلب هو الأسرع.",
      scenario2_advanced: "السياق اللغوي باستخدام 'بينما' يربط جملتين متقابلتين في الصفة (السرعة vs البطء).",
      scenario3_visual: "تخيلي سباقاً، الكلب يركض والطيور ترفرف بكسل. من يصل أولاً؟"
    },
    eliminationHint: "استبعدي الخيارات المتناقضة مع النص الصريح (ج و د)."
  },
  {
    id: 3,
    text: "إذا صعد جسم كتلته 2 كغ بسرعة ثابتة على سطح أفقي ثم بدأ السقوط الحر من ارتفاع 3 م، أي العوامل التالية تؤثر مباشرة على زمن السقوط؟",
    category: QuestionCategory.SCIENTIFIC,
    difficulty: Difficulty.HARD,
    choices: ["كتلة الجسم", "التسارع الناتج عن الجاذبية", "سرعة الجسم الأفقية", "لون الجسم"],
    correctIndex: 1,
    explanations: {
      scenario1_simple: "في السقوط الحر، الجاذبية هي التي تسحب الأشياء لأسفل. الكتلة لا تهم.",
      scenario2_advanced: "قانون السقوط الحر t = sqrt(2h/g). المتغيرات هي الارتفاع (h) والجاذبية (g).",
      scenario3_visual: "تخيلي ريشة وكرة في غرفة مفرغة من الهواء، يسقطان معاً لأن الأرض تسحبهما بنفس التسارع."
    },
    eliminationHint: "اللون (د) والسرعة الأفقية (ج) لا علاقة لهما بالسقوط العمودي."
  },
  {
    id: 4,
    text: "ما هو العدد الذي إذا ضربته في نفسه ثم أضفت إليه 5 أصبح الناتج 30؟",
    category: QuestionCategory.MATHEMATICAL,
    difficulty: Difficulty.MEDIUM,
    choices: ["4", "5", "6", "7"],
    correctIndex: 1, // 5*5=25 + 5 = 30
    explanations: {
      scenario1_simple: "جربي الخيارات: 5 × 5 = 25، زائد 5 يساوي 30.",
      scenario2_advanced: "المعادلة: س² + 5 = 30 -> س² = 25 -> س = 5.",
      scenario3_visual: "تخيلي مربعاً مساحته 25 نضيف له شريطاً بـ 5 ليصبح 30."
    },
    eliminationHint: "الناتج 30 ينتهي بـ 0 أو 5، غالباً الأرقام المرتبطة بـ 5 هي الحل."
  },
  {
    id: 5,
    text: "أي الكلمات التالية هي الشاذة؟ (تفاح - برتقال - كرة - موز)",
    category: QuestionCategory.FLEXIBILITY,
    difficulty: Difficulty.EASY,
    choices: ["تفاح", "برتقال", "كرة", "موز"],
    correctIndex: 2,
    explanations: {
      scenario1_simple: "الكرة جماد للعب، والبقية فواكه للأكل.",
      scenario2_advanced: "التصنيف الفئوي: فواكه vs أدوات رياضية.",
      scenario3_visual: "تخيلي سلة فواكه، هل تضعين الكرة داخلها؟"
    },
    eliminationHint: "ابحثي عن العنصر الذي لا يؤكل."
  },
  {
    id: 6,
    text: "إذا كان (الكتاب) يحتاج إلى (مؤلف)، فـ (البناء) يحتاج إلى...؟",
    category: QuestionCategory.LINGUISTIC,
    difficulty: Difficulty.MEDIUM,
    choices: ["خشب", "مهندس", "أرض", "سقف"],
    correctIndex: 1,
    explanations: {
      scenario1_simple: "الكتاب يصنعه المؤلف، والبناء يصممه ويبنيه المهندس.",
      scenario2_advanced: "العلاقة: (احتياج للفاعل/الصانع). المنتج: صانعه.",
      scenario3_visual: "تخيلي كتاباً عليه اسم الكاتب، وتخيلي مبنى ومعه المهندس يمسك المخطط."
    },
    eliminationHint: "نبحث عن شخص (فاعل) وليس مادة خام مثل الخشب."
  },
  {
    id: 7,
    text: "أكمل المتسلسلة التالية: 2، 4، 8، 16، ...",
    category: QuestionCategory.MATHEMATICAL,
    difficulty: Difficulty.EASY,
    choices: ["20", "24", "30", "32"],
    correctIndex: 3,
    explanations: {
      scenario1_simple: "في كل مرة نضرب الرقم في 2 (نضاعفه). 16 × 2 = 32.",
      scenario2_advanced: "المتسلسلة هندسية أساسها 2. الحد النوني = 2^ن.",
      scenario3_visual: "تخيلي خليتين تنقسمان لتصبحا 4، ثم 8، ثم 16..."
    },
    eliminationHint: "الرقم يتضاعف بسرعة، لذا يجب أن يكون أكبر من 24."
  },
  {
    id: 8,
    text: "العلاقة بين (نخيل : تمر) مثل العلاقة بين (منحل : ...)",
    category: QuestionCategory.LINGUISTIC,
    difficulty: Difficulty.MEDIUM,
    choices: ["نحل", "عسل", "زهرة", "بستان"],
    correctIndex: 1,
    explanations: {
      scenario1_simple: "النخيل يعطينا التمر، والمنحل يعطينا العسل.",
      scenario2_advanced: "العلاقة: مصدر ومنتجه.",
      scenario3_visual: "صورة نخلة تتساقط منها تمور، وصورة خلية نحل يخرج منها عسل."
    },
    eliminationHint: "نبحث عن الناتج وليس المكان أو الفاعل."
  },
  {
    id: 9,
    text: "ما الشكل الذي يكمل النمط؟ (دائرة، مربع، مثلث، دائرة، مربع، ...)",
    category: QuestionCategory.FLEXIBILITY,
    difficulty: Difficulty.EASY,
    choices: ["مستطيل", "مثلث", "دائرة", "مربع"],
    correctIndex: 1,
    explanations: {
      scenario1_simple: "النمط يتكرر كل 3 أشكال: دائرة، مربع، مثلث. بعد المربع الثاني يأتي مثلث.",
      scenario2_advanced: "تتابع دوري بطول 3.",
      scenario3_visual: "ارسميها في عقلك كحلقة تكرر نفسها."
    },
    eliminationHint: "تذكري الترتيب: 1-دائرة 2-مربع 3-مثلث."
  },
  {
    id: 10,
    text: "إذا كان اليوم هو الأربعاء، فما هو اليوم بعد 15 يوماً؟",
    category: QuestionCategory.MATHEMATICAL,
    difficulty: Difficulty.HARD,
    choices: ["الأربعاء", "الخميس", "الجمعة", "السبت"],
    correctIndex: 1,
    explanations: {
      scenario1_simple: "كل 7 أيام يعود نفس اليوم (الأربعاء). 14 يوماً = أسبوعين (أربعاء). اليوم 15 هو اليوم التالي للأربعاء = الخميس.",
      scenario2_advanced: "باقي قسمة 15 على 7 هو 1. نضيف يوماً واحداً للأربعاء.",
      scenario3_visual: "تخيلي التقويم، اقفزي سطرين للأسفل (14 يوماً) ثم خطوة لليسار (يوم إضافي)."
    },
    eliminationHint: "بعد أسبوعين بالضبط يكون أربعاء، نحن نريد يوماً إضافياً."
  },
  {
    id: 11,
    text: "شخص ينظر إلى صورة ويقول: 'ليس لي أخوة ولا أخوات، ولكن والد هذا الرجل هو ابن أبي'. من في الصورة؟",
    category: QuestionCategory.FLEXIBILITY,
    difficulty: Difficulty.HARD,
    choices: ["ابنه", "والده", "هو نفسه", "ابن عمه"],
    correctIndex: 0,
    explanations: {
      scenario1_simple: "'ابن أبي' وأنا ليس لي إخوة يعني 'أنا'. الجملة تصبح: 'والد هذا الرجل هو أنا'. إذاً الرجل في الصورة هو ابني.",
      scenario2_advanced: "تحليل منطقي عكسي: ابن أبي (الوحيد) = المتحدث. والد صاحب الصورة = المتحدث. إذاً صاحب الصورة = ابن المتحدث.",
      scenario3_visual: "ضعي نفسك مكان المتحدث. والد الشخص الذي في الصورة هو أنت. من يكون؟"
    },
    eliminationHint: "بما أنه ليس له إخوة، 'ابن أبي' تعني الشخص نفسه."
  },
  {
    id: 12,
    text: "أي من الخيارات التالية لا ينتمي للمجموعة؟ (غواصة - حوت - سفينة - قارب)",
    category: QuestionCategory.SCIENTIFIC,
    difficulty: Difficulty.MEDIUM,
    choices: ["غواصة", "حوت", "سفينة", "قارب"],
    correctIndex: 1,
    explanations: {
      scenario1_simple: "الحوت كائن حي طبيعي، البقية وسائل نقل من صنع الإنسان.",
      scenario2_advanced: "تصنيف: كائنات حية vs آلات ميكانيكية.",
      scenario3_visual: "تخيلي الأشياء في البحر. الحوت يتنفس ويأكل، البقية جمادات."
    },
    eliminationHint: "ابحثي عن الشيء المخلوق وليس المصنوع."
  },
  {
    id: 13,
    text: "إذا كان ثمن 3 أقلام ودفتر واحد هو 15 ريالاً، وثمن 3 أقلام ودفترين هو 20 ريالاً. فما ثمن الدفتر الواحد؟",
    category: QuestionCategory.MATHEMATICAL,
    difficulty: Difficulty.MEDIUM,
    choices: ["3 ريال", "5 ريال", "4 ريال", "6 ريال"],
    correctIndex: 1,
    explanations: {
      scenario1_simple: "الفرق بين الشراء الأول والثاني هو دفتر إضافي واحد. والفرق في السعر (20 - 15 = 5). إذاً الدفتر بـ 5 ريال.",
      scenario2_advanced: "معادلة 1: 3س + ص = 15. معادلة 2: 3س + 2ص = 20. بطرح 1 من 2: ص = 5.",
      scenario3_visual: "تخيلي الكفتين: الزيادة الوحيدة هي دفتر، والزيادة في السعر 5 ريال."
    },
    eliminationHint: "قارني المجموعتين، الفرق هو سعر الدفتر."
  },
  {
    id: 14,
    text: "أكمل المثل: 'لا يؤجل عمل اليوم إلى ...'",
    category: QuestionCategory.LINGUISTIC,
    difficulty: Difficulty.EASY,
    choices: ["الأمس", "الغد", "المستقبل", "الصباح"],
    correctIndex: 1,
    explanations: {
      scenario1_simple: "المثل المشهور يحث على الإنجاز الفوري وعدم التأجيل لليوم التالي (الغد).",
      scenario2_advanced: "حكمة عن إدارة الوقت.",
      scenario3_visual: "صورة لجدول أعمال اليوم، لا ترحّلي المهام ليوم غد."
    },
    eliminationHint: "التأجيل يكون لزمن قادم قريب."
  },
  {
    id: 15,
    text: "ما العلاقة بين: (رئة : تنفس)؟",
    category: QuestionCategory.LINGUISTIC,
    difficulty: Difficulty.MEDIUM,
    choices: ["أنف : رائحة", "عين : إبصار", "يد : كتابة", "أذن : قرط"],
    correctIndex: 1,
    explanations: {
      scenario1_simple: "الرئة عضو وظيفته الأساسية التنفس. العين عضو وظيفته الأساسية الإبصار.",
      scenario2_advanced: "علاقة عضو ووظيفته الحيوية اللاإرادية/الأساسية.",
      scenario3_visual: "صورة جسم الإنسان، الرئة للهواء، والعين للضوء."
    },
    eliminationHint: "اليد وظيفتها متعددة (ليست فقط الكتابة)، الأذن وظيفتها السمع (القرط زينة)."
  }
];