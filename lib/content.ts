import type { Bi } from './i18n';

export type Program = {
  slug: string;
  n: string;
  name: Bi;
  tagline: Bi;
  level: Bi;
  length: Bi;
  image: string;
  body: Bi;
  includes: Bi[];
  slots: Bi[];
};

export const programs: Program[] = [
  {
    slug: 'strength-foundations',
    n: '01',
    name: { en: 'Strength foundations', ar: 'أساسيات القوة' },
    tagline: { en: 'Squat, press, pull. Technique first, then load.', ar: 'سكوات، بريس، سحب. التقنية الأول، وبعدين الوزن.' },
    level: { en: 'All levels', ar: 'كل المستويات' },
    length: { en: '60 min, 3 times a week', ar: '٦٠ دقيقة، ٣ مرات أسبوعياً' },
    image: '/img/g7.jpg',
    body: {
      en: 'Six lifters per coach, one barbell each. The first four weeks are technique only: you will not add weight until the movement is repeatable without thinking about it. After that we run a simple linear progression, written on the board before every session.',
      ar: 'ستة متدربين لكل كوتش، وبار واحد لكل واحد. أول أربع أسابيع تقنية بس: مش هتزود وزن غير لما الحركة تتكرر من غير ما تفكر فيها. بعدها بنمشي على تقدم خطي بسيط، مكتوب على السبورة قبل كل حصة.',
    },
    includes: [
      { en: 'Barbell, rack and platform work', ar: 'شغل بار وراك ومنصة' },
      { en: 'Written progression for the block', ar: 'خطة تقدم مكتوبة للبلوك' },
      { en: 'Video review of one lift a week', ar: 'مراجعة فيديو لرفعة واحدة كل أسبوع' },
    ],
    slots: [
      { en: 'Sun, Tue, Thu — 7:00 am', ar: 'السبت والثلاثاء والخميس — ٧:٠٠ ص' },
      { en: 'Sun, Tue, Thu — 6:30 pm', ar: 'السبت والثلاثاء والخميس — ٦:٣٠ م' },
    ],
  },
  {
    slug: 'boxing',
    n: '02',
    name: { en: 'Boxing', ar: 'ملاكمة' },
    tagline: { en: 'Pad work, bag rounds and light sparring.', ar: 'شغل بادات وجولات كيس وسبارينج خفيف.' },
    level: { en: 'Beginner to intermediate', ar: 'من المبتدئ للمتوسط' },
    length: { en: '75 min, evenings', ar: '٧٥ دقيقة، بالليل' },
    image: '/img/g3.jpg',
    body: {
      en: 'Wraps and gloves, no boots needed. A session is twenty minutes of footwork and drills, three pad rounds, then conditioning. Sparring is optional, controlled, and never in the first month.',
      ar: 'لفافات وجوانتي، مش محتاج بوت. الحصة ٢٠ دقيقة حركة وتدريبات، تلات جولات بادات، وبعدها لياقة. السبارينج اختياري ومتحكم فيه، ومش في أول شهر.',
    },
    includes: [
      { en: 'Coach-held pad rounds', ar: 'جولات بادات مع الكوتش' },
      { en: 'Optional Saturday sparring', ar: 'سبارينج اختياري السبت' },
      { en: 'Wraps on your first visit', ar: 'لفافات في أول زيارة' },
    ],
    slots: [
      { en: 'Sun, Mon, Wed — 7:30 pm', ar: 'السبت والاتنين والأربع — ٧:٣٠ م' },
      { en: 'Sat — 11:00 am sparring', ar: 'الجمعة — ١١:٠٠ ص سبارينج' },
    ],
  },
  {
    slug: 'kettlebell-conditioning',
    n: '03',
    name: { en: 'Kettlebell conditioning', ar: 'لياقة الكيتل بيل' },
    tagline: { en: 'Short, hard circuits that build engine.', ar: 'دوائر قصيرة وصعبة بتبني لياقة.' },
    level: { en: 'Intermediate', ar: 'متوسط' },
    length: { en: '45 min, mornings', ar: '٤٥ دقيقة، الصبح' },
    image: '/img/g5.jpg',
    body: {
      en: 'Swings, cleans, carries. Eight stations, forty seconds on, twenty off, twice through. It is the shortest session on the timetable and the one people skip when they are tired.',
      ar: 'سوينج وكليانات وحمل. تمن محطات، ٤٠ ثانية شغل و٢٠ راحة، مرتين. أقصر حصة في الجدول، وهي اللي الناس بتفوّتها لما يكونوا تعبانين.',
    },
    includes: [
      { en: 'Kettlebell technique screen', ar: 'تقييم تقنية الكيتل بيل' },
      { en: 'Heart-rate zones on the wall', ar: 'مناطق النبض على الحيطة' },
      { en: 'Scaled bell weights', ar: 'أوزان كيتل بيل متدرجة' },
    ],
    slots: [{ en: 'Mon, Wed, Fri — 6:00 am', ar: 'الاتنين والأربع والجمعة — ٦:٠٠ ص' }],
  },
  {
    slug: 'swim-squad',
    n: '04',
    name: { en: 'Swim squad', ar: 'فريق السباحة' },
    tagline: { en: 'A 25 m pool and a coach on the deck.', ar: 'حوض ٢٥ متر وكوتش على الحافة.' },
    level: { en: 'Can swim 100 m', ar: 'بتعرف تعوم ١٠٠ متر' },
    length: { en: '60 min, 2 times a week', ar: '٦٠ دقيقة، مرتين أسبوعياً' },
    image: '/img/g6.jpg',
    body: {
      en: 'Sets written for the group, not for a race. Six lanes, two speeds, and a coach who will fix your catch before your times. Bring your own goggles; we have spare caps.',
      ar: 'تمارين مكتوبة للمجموعة، مش لسباق. ست حارات وسرعتين وكوتش بيصلّح حركة إيدك قبل توقيتك. هات النضارة بتاعتك؛ إحنا عندنا بونيهات زيادة.',
    },
    includes: [
      { en: 'Deck coaching every session', ar: 'كوتش على الحافة كل حصة' },
      { en: 'Two pace groups', ar: 'مجموعتين سرعة' },
      { en: 'Monthly 400 m time trial', ar: 'اختبار ٤٠٠ متر شهري' },
    ],
    slots: [{ en: 'Tue, Thu — 8:00 pm', ar: 'الثلاثاء والخميس — ٨:٠٠ م' }],
  },
];

export function programBySlug(slug: string) {
  return programs.find((p) => p.slug === slug);
}

export const plans: { name: Bi; price: string; period: Bi; note: Bi; features: Bi[]; featured?: boolean }[] = [
  {
    name: { en: 'Day pass', ar: 'تذكرة يوم' },
    price: 'EGP 150',
    period: { en: 'per visit', ar: 'للزيارة' },
    note: { en: 'Try it once, no commitment.', ar: 'جرّب مرة، من غير التزام.' },
    features: [
      { en: 'Gym floor access', ar: 'دخول صالة الأثقال' },
      { en: 'Locker for the day', ar: 'لوكر لليوم' },
      { en: 'One group class if there is space', ar: 'حصة جماعية لو في مكان' },
    ],
  },
  {
    name: { en: 'Monthly', ar: 'شهري' },
    price: 'EGP 650',
    period: { en: 'per month', ar: 'في الشهر' },
    note: { en: 'Most people start here.', ar: 'أغلب الناس بتبدأ هنا.' },
    featured: true,
    features: [
      { en: 'Unlimited gym floor', ar: 'صالة أثقال بلا حدود' },
      { en: 'All group classes', ar: 'كل الحصص الجماعية' },
      { en: 'Monthly body composition check', ar: 'قياس تكوين الجسم شهرياً' },
      { en: 'Freeze for one month a year', ar: 'تجميد شهر في السنة' },
    ],
  },
  {
    name: { en: 'Annual', ar: 'سنوي' },
    price: 'EGP 5,900',
    period: { en: 'per year', ar: 'في السنة' },
    note: { en: 'Pay once, train all year.', ar: 'ادفع مرة واتمرن السنة كلها.' },
    features: [
      { en: 'Everything in Monthly', ar: 'كل حاجة في الشهري' },
      { en: 'Pool access', ar: 'دخول حوض السباحة' },
      { en: 'Two one-to-one coach sessions', ar: 'حصتين كوتشنج فردي' },
      { en: 'Guest pass every month', ar: 'دعوة ضيف كل شهر' },
    ],
  },
];

export const timetable: { day: Bi; rows: { time: string; name: Bi; coach: string; room: Bi }[] }[] = [
  {
    day: { en: 'Sun', ar: 'السبت' },
    rows: [
      { time: '07:00', name: { en: 'Strength foundations', ar: 'أساسيات القوة' }, coach: 'Youssef', room: { en: 'Platform floor', ar: 'منصة الأثقال' } },
      { time: '18:30', name: { en: 'Strength foundations', ar: 'أساسيات القوة' }, coach: 'Youssef', room: { en: 'Platform floor', ar: 'منصة الأثقال' } },
      { time: '19:30', name: { en: 'Boxing', ar: 'ملاكمة' }, coach: 'Rania', room: { en: 'Ring', ar: 'الحلبة' } },
    ],
  },
  {
    day: { en: 'Mon', ar: 'الاتنين' },
    rows: [
      { time: '06:00', name: { en: 'Kettlebell conditioning', ar: 'لياقة الكيتل بيل' }, coach: 'Hassan', room: { en: 'Studio 2', ar: 'استوديو ٢' } },
      { time: '19:30', name: { en: 'Boxing', ar: 'ملاكمة' }, coach: 'Rania', room: { en: 'Ring', ar: 'الحلبة' } },
    ],
  },
  {
    day: { en: 'Tue', ar: 'الثلاثاء' },
    rows: [
      { time: '07:00', name: { en: 'Strength foundations', ar: 'أساسيات القوة' }, coach: 'Youssef', room: { en: 'Platform floor', ar: 'منصة الأثقال' } },
      { time: '20:00', name: { en: 'Swim squad', ar: 'فريق السباحة' }, coach: 'Mai', room: { en: 'Pool', ar: 'الحوض' } },
    ],
  },
  {
    day: { en: 'Wed', ar: 'الأربع' },
    rows: [
      { time: '06:00', name: { en: 'Kettlebell conditioning', ar: 'لياقة الكيتل بيل' }, coach: 'Hassan', room: { en: 'Studio 2', ar: 'استوديو ٢' } },
      { time: '19:30', name: { en: 'Boxing', ar: 'ملاكمة' }, coach: 'Rania', room: { en: 'Ring', ar: 'الحلبة' } },
    ],
  },
  {
    day: { en: 'Thu', ar: 'الخميس' },
    rows: [
      { time: '07:00', name: { en: 'Strength foundations', ar: 'أساسيات القوة' }, coach: 'Youssef', room: { en: 'Platform floor', ar: 'منصة الأثقال' } },
      { time: '20:00', name: { en: 'Swim squad', ar: 'فريق السباحة' }, coach: 'Mai', room: { en: 'Pool', ar: 'الحوض' } },
    ],
  },
  {
    day: { en: 'Fri', ar: 'الجمعة' },
    rows: [
      { time: '06:00', name: { en: 'Kettlebell conditioning', ar: 'لياقة الكيتل بيل' }, coach: 'Hassan', room: { en: 'Studio 2', ar: 'استوديو ٢' } },
      { time: '11:00', name: { en: 'Boxing sparring', ar: 'سبارينج ملاكمة' }, coach: 'Rania', room: { en: 'Ring', ar: 'الحلبة' } },
    ],
  },
];

export const coaches: { name: string; role: Bi; line: Bi; slots: Bi; image: string }[] = [
  { name: 'Youssef Adel', role: { en: 'Head coach, strength', ar: 'الكوتش الرئيسي، قوة' }, line: { en: 'Twelve years on a platform. Will not let you add weight early.', ar: '١٢ سنة على المنصة. مش هيسيبك تزود وزن بدري.' }, slots: { en: 'Sun, Tue, Thu · 7:00 am & 6:30 pm', ar: 'السبت والثلاثاء والخميس · ٧:٠٠ ص و٦:٣٠ م' }, image: '/img/coach-youssef.jpg' },
  { name: 'Rania Fouad', role: { en: 'Boxing', ar: 'ملاكمة' }, line: { en: 'Amateur champion, six years coaching. Wraps hands better than anyone here.', ar: 'بطلة للهواة، ٦ سنين تدريب. بتلف الإيد أحسن من أي حد هنا.' }, slots: { en: 'Sun, Mon, Wed · 7:30 pm', ar: 'السبت والاتنين والأربع · ٧:٣٠ م' }, image: '/img/coach-rania.jpg' },
  { name: 'Hassan Kamal', role: { en: 'Conditioning', ar: 'لياقة' }, line: { en: 'Keeps the circuits honest and the clock running.', ar: 'بيخلي الدوائر صادقة والساعة ماشية.' }, slots: { en: 'Mon, Wed, Fri · 6:00 am', ar: 'الاتنين والأربع والجمعة · ٦:٠٠ ص' }, image: '/img/coach-hassan.jpg' },
  { name: 'Mai Sobhy', role: { en: 'Swim squad', ar: 'فريق السباحة' }, line: { en: 'Fixes the catch first. Times come later.', ar: 'بيصلّح حركة الإيد الأول. التوقيتات بتيجي بعدين.' }, slots: { en: 'Tue, Thu · 8:00 pm', ar: 'الثلاثاء والخميس · ٨:٠٠ م' }, image: '/img/coach-mai.jpg' },
];

export const stats = [
  { value: '1,200', label: { en: 'm² training floor', ar: 'متر مربع صالة' } },
  { value: '18', label: { en: 'Weekly classes', ar: 'حصة أسبوعياً' } },
  { value: '9', label: { en: 'Coaches', ar: 'كوتش' } },
  { value: '25', label: { en: 'Metre pool', ar: 'متر طول الحوض' } },
];

export const programDetail: Record<
  string,
  { price: string; weeks: { title: Bi; body: Bi }[]; outcomes: Bi[] }
> = {
  'strength-foundations': {
    price: '1,800 EGP / 8 weeks',
    weeks: [
      {
        title: { en: 'Weeks 1-2: the positions', ar: 'أسبوع ١-٢: الأوضاع' },
        body: {
          en: 'Empty bar and light plates only. Squat, hinge, press, row. You leave each session knowing what to fix next time.',
          ar: 'بار فاضي وأوزان خفيفة بس. سكوات، هينج، بريس، رو. تخرج من كل حصة عارف هتصلّح إيه المرة الجاية.',
        },
      },
      {
        title: { en: 'Weeks 3-4: load arrives', ar: 'أسبوع ٣-٤: الوزن يبدأ' },
        body: {
          en: 'Weight goes up every session while the movement stays the same. We film one lift a week and watch it together.',
          ar: 'الوزن بيزيد كل حصة والحركة زي ما هي. بنصوّر رفعة كل أسبوع ونتفرج عليها مع بعض.',
        },
      },
      {
        title: { en: 'Weeks 5-8: the block', ar: 'أسبوع ٥-٨: البلوك' },
        body: {
          en: 'A written progression on the board, three sessions a week. Week eight is a test week, not a max-out.',
          ar: 'خطة تقدم مكتوبة على السبورة، ٣ حصص أسبوعياً. الأسبوع التامن اختبار، مش محاولة أقصى وزن.',
        },
      },
    ],
    outcomes: [
      { en: 'A squat, hinge and press you can repeat safely', ar: 'سكوات وهينج وبريس تعرف تكررهم بأمان' },
      { en: 'A written plan you keep when the block ends', ar: 'خطة مكتوبة تاخدها معاك بعد البلوك' },
      { en: 'Numbers to start the next block from', ar: 'أرقام تبدأ منها البلوك اللي بعده' },
    ],
  },
  boxing: {
    price: '1,500 EGP / 8 weeks',
    weeks: [
      {
        title: { en: 'Weeks 1-2: stance and feet', ar: 'أسبوع ١-٢: الوقفة والرجلين' },
        body: {
          en: 'No gloves on the first night. Stance, guard, step. You will be bored and it will be the most useful fortnight.',
          ar: 'مفيش جوانتي أول ليلة. وقفة، جارد، خطوة. هتزهق، وهيكون أنفع أسبوعين.',
        },
      },
      {
        title: { en: 'Weeks 3-5: bag and pads', ar: 'أسبوع ٣-٥: كيس وبادات' },
        body: {
          en: 'Three pad rounds per session with a coach holding. Combinations get longer, the clock gets shorter.',
          ar: 'تلات جولات بادات كل حصة مع كوتش ماسك. الكومبينيشن بيطول والوقت بيقصر.',
        },
      },
      {
        title: { en: 'Weeks 6-8: optional sparring', ar: 'أسبوع ٦-٨: سبارينج اختياري' },
        body: {
          en: 'Light, controlled rounds on Saturday if you want them. Headgear provided, no one is pushed in.',
          ar: 'جولات خفيفة ومتحكم فيها السبت لو عايز. الهيدجير موجود، ومحدش بيتدفع.',
        },
      },
    ],
    outcomes: [
      { en: 'Clean footwork under fatigue', ar: 'حركة رجلين نظيفة تحت التعب' },
      { en: 'Three combinations you can throw without thinking', ar: 'تلات كومبينيشن ترميهم من غير تفكير' },
      { en: 'Conditioning that survives a real round', ar: 'لياقة تعيش جولة حقيقية' },
    ],
  },
  'kettlebell-conditioning': {
    price: '1,200 EGP / 8 weeks',
    weeks: [
      {
        title: { en: 'Weeks 1-3: the swing', ar: 'أسبوع ١-٣: السوينج' },
        body: {
          en: 'One movement, taught slowly. Hinge from the hips, not a squat. Everything else in the program is built on it.',
          ar: 'حركة واحدة، بتتدرس بالراحة. هينج من الوسط، مش سكوات. كل البرنامج مبني عليها.',
        },
      },
      {
        title: { en: 'Weeks 4-6: circuits', ar: 'أسبوع ٤-٦: الدوائر' },
        body: {
          en: 'Eight stations, two passes. Clean, press, carry, swing. Forty on, twenty off, and the clock does not negotiate.',
          ar: 'تمن محطات، مرتين. كليان، بريس، كاري، سوينج. ٤٠ شغل و٢٠ راحة، والساعة مش بتفاوض.',
        },
      },
      {
        title: { en: 'Weeks 7-8: density', ar: 'أسبوع ٧-٨: الكثافة' },
        body: {
          en: 'Same work, less rest. You finish when the last station is done, not when you feel like it.',
          ar: 'نفس الشغل براحة أقل. تخلص لما آخر محطة تخلص، مش لما تحس إنك خلصت.',
        },
      },
    ],
    outcomes: [
      { en: 'A swing that will not hurt your back', ar: 'سوينج مش هيوجع ضهرك' },
      { en: 'A 20-minute session you can do anywhere', ar: 'حصة ٢٠ دقيقة تعملها في أي مكان' },
      { en: 'A conditioning baseline you can measure', ar: 'لياقة أساسية تقدر تقيسها' },
    ],
  },
  'swim-squad': {
    price: '1,600 EGP / 8 weeks',
    weeks: [
      {
        title: { en: 'Weeks 1-2: the catch', ar: 'أسبوع ١-٢: حركة الإيد' },
        body: {
          en: 'Drills only, no intervals. A coach on the deck watching hands, not stopwatches.',
          ar: 'تدريبات بس، مفيش إنترفالات. كوتش على الحافة بيتفرج على الإيد، مش على الساعة.',
        },
      },
      {
        title: { en: 'Weeks 3-6: sets', ar: 'أسبوع ٣-٦: التمارين' },
        body: {
          en: 'Written sets for two pace groups. You will know your send-off times before you get in the water.',
          ar: 'تمارين مكتوبة لمجموعتين سرعة. هتعرف أوقات الانطلاق قبل ما تنزل الماية.',
        },
      },
      {
        title: { en: 'Weeks 7-8: the 400', ar: 'أسبوع ٧-٨: ٤٠٠ متر' },
        body: {
          en: 'A 400 m time trial in week eight, then the same test three months later. That is the only number that counts.',
          ar: 'اختبار ٤٠٠ متر في الأسبوع التامن، ونفس الاختبار بعد تلات شهور. ده الرقم الوحيد اللي بيفرق.',
        },
      },
    ],
    outcomes: [
      { en: 'A repeatable 400 m time', ar: 'وقت ٤٠٠ متر تقدر تكرره' },
      { en: 'Freestyle you can hold for 20 minutes', ar: 'فري ستايل تقدر تكمل بيه ٢٠ دقيقة' },
      { en: 'Two sets you can swim alone afterwards', ar: 'تمرينين تعومهم لوحدك بعد كده' },
    ],
  },
};

export const faqs: { q: Bi; a: Bi }[] = [
  {
    q: { en: 'Is the first session really free?', ar: 'أول حصة مجاناً بجد؟' },
    a: {
      en: 'Yes, including the assessment. No card, no deposit, and we do not call you afterwards unless you ask us to.',
      ar: 'أيوه، ومعاها التقييم. مفيش كارت ولا عربون، ومش بنكلمك بعدها غير لو طلبت.',
    },
  },
  {
    q: { en: 'Do I need to be fit before I start?', ar: 'لازم أكون لائق قبل ما أبدأ؟' },
    a: {
      en: 'No. The first four weeks of every program are technique, and every exercise has a lighter version on the board.',
      ar: 'لأ. أول أربع أسابيع في كل برنامج تقنية، وكل تمرين ليه نسخة أخف على السبورة.',
    },
  },
  {
    q: { en: 'Can I freeze my membership?', ar: 'أقدر أجمّد الاشتراك؟' },
    a: {
      en: 'Monthly members can freeze for up to 30 days a year, annual members for 60. Tell the desk a week ahead.',
      ar: 'الشهري يقدر يجمّد ٣٠ يوم في السنة، والسنوي ٦٠. بلّغ الاستقبال قبلها بأسبوع.',
    },
  },
  {
    q: { en: 'Is there parking?', ar: 'في باركينج؟' },
    a: {
      en: 'Twelve spaces behind the building, first come. The metro is a six-minute walk from the door.',
      ar: '١٢ مكان ورا المبنى، اللي يلحق. المترو ٦ دقايق مشي من الباب.',
    },
  },
  {
    q: { en: 'Are the photos real?', ar: 'الصور حقيقية؟' },
    a: {
      en: 'The gym photos are openly licensed stock, not this building. Names, prices and reviews on this template are fictional.',
      ar: 'صور الجيم من مكتبة مفتوحة الترخيص، مش المبنى ده. الأسماء والأسعار والمراجعات في القالب خيالية.',
    },
  },
];

export const testimonials: { quote: Bi; name: string; detail: Bi }[] = [
  {
    quote: {
      en: 'I came in for three sessions and stayed two years. The coach knew my numbers before I did.',
      ar: 'دخلت أعمل تلات حصص وقعدت سنتين. الكوتش كان عارف أرقامي قبلي.',
    },
    name: 'Nour H.',
    detail: { en: 'Strength foundations, 2 years', ar: 'أساسيات القوة، سنتين' },
  },
  {
    quote: {
      en: 'The boxing class is the only place I stop looking at my phone for 75 minutes.',
      ar: 'حصّة الملاكمة هي المكان الوحيد اللي ببطل فيه أبص على الموبايل ٧٥ دقيقة.',
    },
    name: 'Karim S.',
    detail: { en: 'Boxing, 8 months', ar: 'ملاكمة، ٨ شهور' },
  },
  {
    quote: {
      en: 'Pool at 8 pm, no crowd, a coach who actually watches. Took 40 seconds off my 400.',
      ar: 'الحوض ٨ بالليل، مفيش زحمة، وكوتش بيتفرج فعلاً. نقّصت ٤٠ ثانية من ٤٠٠ متر.',
    },
    name: 'Layla M.',
    detail: { en: 'Swim squad, 1 year', ar: 'فريق السباحة، سنة' },
  },
];
