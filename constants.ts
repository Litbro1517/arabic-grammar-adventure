import { BookOpenText, Puzzle, Feather } from 'lucide-react';
import type { Lesson, LevelRank } from './types';
import { QuizType } from './types';

export const LEVEL_RANKS: { [key: number]: LevelRank } = {
    1: { min: 0, max: 49, title: 'المتعلم الجديد', badge: '🥇' },
    2: { min: 50, max: 99, title: 'المتعلم النشيط', badge: '🥈' },
    3: { min: 100, max: 149, title: 'المتعلم الذكي', badge: '🥉' },
    4: { min: 150, max: 199, title: 'البطل الصغير', badge: '🏅' },
    5: { min: 200, max: 200, title: 'نجم القواعد', badge: '🌟' },
};

export const LESSONS_DATA: Lesson[] = [
  {
    id: 'sarf',
    title: 'الصرف والتحويل',
    icon: BookOpenText,
    color: 'bg-blue-100 border-blue-400 text-blue-800',
    rules: [
      {
        id: 'mujarrad-mazid',
        title: 'الفعل المجرد والمزيد',
        explanation: 'الفعل المجرد هو الذي جميع حروفه أصلية (مثل: كَتَبَ). المزيد هو الذي أضفنا إليه حرفاً أو أكثر (مثل: استكتَبَ).',
        example: 'مجرد: جلس. مزيد: تَعارَفَ (بزيادة التاء والألف).',
        quizzes: [ 
            {
                id: 1, type: QuizType.MCQ,
                question_ar: 'الفعل "اِستَقبَلَ" هو فعل:',
                options_ar: ['مجرد ثلاثي', 'مزيد بحرفين', 'مزيد بثلاثة أحرف'],
                answer_ar: 'مزيد بثلاثة أحرف',
                feedback_ar: 'صحيح. أصل الفعل "قَبِلَ"، والزيادة هي الألف والسين والتاء.',
            },
            {
                id: 2, type: QuizType.TrueFalse,
                question_ar: 'الفعل "سَجَّلَ" فعل مجرد.',
                options_ar: ['صحيح', 'خطأ'],
                answer_ar: 'خطأ',
                feedback_ar: 'خطأ. "سجّل" مزيد بتضعيف الجيم. أصله "سَجَلَ".',
            },
            {
                id: 3, type: QuizType.Input,
                question_ar: 'ما نوع الفعل "انفَعَلَ" من حيث التجرد والزيادة؟',
                placeholder: 'مجرد / مزيد',
                options_ar: [],
                answer_ar: 'مزيد',
                feedback_ar: 'أحسنت. الفعل مزيد بالألف والنون. أصله "فَعَلَ".',
            },
            {
                id: 4, type: QuizType.MCQ,
                question_ar: 'الفعل "أَكْرَمَ" هو فعل:',
                options_ar: ['مجرد', 'مزيد'],
                answer_ar: 'مزيد',
                feedback_ar: 'رائع! الهمزة في أوله حرف زائد، أصله "كَرُمَ".',
            }
        ]
      },
      {
        id: 'sahih-muattal',
        title: 'الفعل الصحيح والمعتل',
        explanation: 'الفعل الصحيح هو ما خلت حروفه الأصلية من أحرف العلة (و، أ، ي). الفعل المعتل هو ما كان أحد أحرفه الأصلية حرف علة.',
        example: 'صحيح: سَلِمَ، أخذَ، مدَّ. معتل: وعَدَ (مثال)، قالَ (أجوف)، سعى (ناقص).',
        quizzes: [ 
            {
                id: 5, topic: 'sarf', type: QuizType.MCQ,
                question_ar: 'الفعل "مَدَّ" فعل صحيح من نوع:',
                options_ar: ['سالم', 'مهموز', 'مضعف'],
                answer_ar: 'مضعف',
                feedback_ar: 'صحيح. حروفه الأصلية تتضمن حرفاً مكرراً (الدال).',
            },
            {
                id: 6, topic: 'sarf', type: QuizType.MCQ,
                question_ar: 'الفعل "رَمَى" هو معتل ناقص لأن حرف العلة جاء:',
                options_ar: ['في أوله (الفاء)', 'في وسطه (العين)', 'في آخره (اللام)'],
                answer_ar: 'في آخره (اللام)',
                feedback_ar: 'أجبتَ بصواب. الناقص هو ما كانت لامه حرف علة.',
            },
            {
                id: 7, topic: 'sarf', type: QuizType.TrueFalse,
                question_ar: 'الفعل "أكَلَ" فعل صحيح سالم.',
                options_ar: ['صحيح', 'خطأ'],
                answer_ar: 'خطأ',
                feedback_ar: 'خطأ. هو صحيح مهموز لأن أحد حروفه الأصلية همزة.',
            },
            {
                id: 8, type: QuizType.MCQ,
                question_ar: 'أي من الأفعال التالية معتل أجوف؟',
                options_ar: ['سعى', 'باع', 'وجد'],
                answer_ar: 'باع',
                feedback_ar: 'صحيح. "باع" حرف العلة فيه في الوسط.',
            }
        ]
      },
    ]
  },
  {
    id: 'tarakib',
    title: 'التراكيب',
    icon: Puzzle,
    color: 'bg-amber-100 border-amber-400 text-amber-800',
    rules: [
      {
        id: 'jumla-ismiyya',
        title: 'الجملة الاسمية وأنواع الخبر',
        explanation: 'تتكون الجملة الاسمية من المبتدأ والخبر. يأتي الخبر مفرداً (كلمة واحدة)، أو جملة (فعلية أو اسمية)، أو شبه جملة (جار ومجرور أو ظرف).',
        example: 'الطفلُ (مبتدأ) مُبْتَسِمٌ (خبر مفرد). الطفلُ ثيابُهُ نظيفةٌ (خبر جملة اسمية). الطائرُ فوقَ الشجرةِ (خبر شبه جملة).',
        quizzes: [ 
            {
                id: 9, type: QuizType.MCQ,
                question_ar: 'تتكون الجملة الاسمية من:',
                options_ar: ['فعل وفاعل', 'مبتدأ وخبر', 'ناسخ واسمه وخبره'],
                answer_ar: 'مبتدأ وخبر',
                feedback_ar: 'إجابة رائعة. هما الركنان الأساسيان للجملة الاسمية.',
            },
            {
                id: 10, type: QuizType.MCQ,
                question_ar: 'ما نوع الخبر في جملة "المعلمُ يشرحُ الدرس"؟',
                options_ar: ['مفرد', 'جملة اسمية', 'جملة فعلية'],
                answer_ar: 'جملة فعلية',
                feedback_ar: 'صحيح. "يشرح الدرس" جملة فعلية كاملة.',
            },
            {
                id: 11, type: QuizType.Input,
                question_ar: 'الخبر في جملة "الكتابُ فوقَ الرفِ" من نوع:',
                placeholder: 'نوع الخبر',
                options_ar: [],
                answer_ar: 'شبه جملة',
                feedback_ar: 'أحسنت. "فوق" ظرف مكان، والخبر هنا شبه جملة ظرفية.',
            },
            {
                id: 12, type: QuizType.TrueFalse,
                question_ar: 'يجب أن يحتوي الخبر الجملة على ضمير يعود على المبتدأ.',
                options_ar: ['صحيح', 'خطأ'],
                answer_ar: 'صحيح',
                feedback_ar: 'هذا صحيح. هذا الضمير يسمى "الرابط".',
            },
        ]
      },
      {
        id: 'kana-akhawatuha',
        title: 'كان وأخواتها',
        explanation: 'هي أفعال ناقصة تدخل على الجملة الاسمية. عملها: ترفع المبتدأ (ويسمى اسمها)، وتنصب الخبر (ويسمى خبرها).',
        example: 'كانَ الجوُّ (اسم كان مرفوع) جميلاً (خبر كان منصوب).',
        quizzes: [ 
            {
                id: 13, type: QuizType.MCQ,
                question_ar: 'ما هو عمل "كان وأخواتها"؟',
                options_ar: ['ترفع المبتدأ وتنصب الخبر', 'تنصب المبتدأ والخبر', 'تنصب المبتدأ وترفع الخبر'],
                answer_ar: 'ترفع المبتدأ وتنصب الخبر',
                feedback_ar: 'إجابة ممتازة. (الرفع ثم النصب).',
            },
            {
                id: 14, type: QuizType.Input,
                question_ar: 'أدخل "أصبح" على جملة "الطالبُ مجتهدٌ". ما هو خبر أصبح؟',
                placeholder: 'اكتب الكلمة الصحيحة',
                options_ar: [],
                answer_ar: 'مجتهداً',
                feedback_ar: 'صحيح. أصبح منصوباً وعلامة نصبه الفتحة.',
            },
            {
                id: 15, type: QuizType.MCQ,
                question_ar: 'أي من الكلمات التالية ليست من أخوات كان؟',
                options_ar: ['صار', 'لكنّ', 'ظلّ'],
                answer_ar: 'لكنّ',
                feedback_ar: 'صحيح. لكنّ من أخوات "إنّ" التي تنصب المبتدأ.',
            },
            {
                id: 16, type: QuizType.Input,
                question_ar: 'الكلمة التي ترفعها "كان" وتسمى اسمها هي:',
                placeholder: 'اكتب الكلمة',
                options_ar: [],
                answer_ar: 'المبتدأ',
                feedback_ar: 'هذا هو المبتدأ الأصلي للجملة الاسمية.',
            },
        ]
      },
    ]
  },
  {
    id: 'imla',
    title: 'الإملاء',
    icon: Feather,
    color: 'bg-teal-100 border-teal-400 text-teal-800',
    rules: [
      {
        id: 'ta-marbuta-mabsuta',
        title: 'التاء المربوطة والمبسوطة',
        explanation: 'التاء المربوطة (ـة/ة) يصح الوقوف عليها بالهاء (مثل: مدينة). التاء المبسوطة (ـت/ت) تأتي في آخر الأفعال أو جمع المؤنث السالم أو إذا سبقها ساكن.',
        example: 'مربوطة: سيارة. مبسوطة: طالبات، بيت.',
        quizzes: [ 
            {
                id: 17, type: QuizType.MCQ,
                question_ar: 'متى تكتب التاء مربوطة (ـة/ة)؟',
                options_ar: ['في آخر الأفعال', 'في جمع المؤنث السالم', 'إذا صح الوقوف عليها هاء'],
                answer_ar: 'إذا صح الوقوف عليها هاء',
                feedback_ar: 'أحسنت. يمكن أن نقول "مدرسة" أو نقف عليها بـ "مدرسه".',
            },
            {
                id: 18, type: QuizType.Input,
                question_ar: 'لماذا كتبت التاء مبسوطة في كلمة "بِنْت"؟',
                placeholder: 'بسبب...؟',
                options_ar: [],
                answer_ar: 'سبقها ساكن',
                feedback_ar: 'صحيح. النون في "بنت" ساكنة، لذلك تكتب التاء مبسوطة.',
            },
        ]
      },
      {
        id: 'hamzat-wasl-qat',
        title: 'همزتا الوصل والقطع',
        explanation: 'همزة الوصل (ا) تثبت في النطق عند البدء وتسقط عند الوصل (مثل: واكتبْ). همزة القطع (أ/إ) تثبت نطقاً وخطاً في كل الأحوال (مثل: أحمد، إنّ).',
        example: 'وصل: اذهب، الاسم، المدرسة. قطع: أخذ، إنّ، إيمان.',
        quizzes: [ 
            {
                id: 19, type: QuizType.MCQ,
                question_ar: 'كلمة "اِستفادة" تبدأ بهمزة:',
                options_ar: ['قطع', 'وصل'],
                answer_ar: 'وصل',
                feedback_ar: 'ممتاز! لأنها مصدر الفعل السداسي "استفاد".',
            },
            {
                id: 20, type: QuizType.TrueFalse,
                question_ar: 'همزة القطع (أ/إ) لا تنطق عند وصل الكلام بها.',
                options_ar: ['صحيح', 'خطأ'],
                answer_ar: 'خطأ',
                feedback_ar: 'خطأ. همزة القطع تثبت في الوصل والبدء.',
            },
        ]
      },
    ]
  },
];