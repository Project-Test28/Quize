// تعريف المواضيع مع الصور والأسئلة (الثقافة العامة منفصلة في culture-data.js)
const TOPICS = [
  {
    id: "math",
    name: "الرياضيات",
    desc: "عمليات وأسئلة حسابية سهلة",
    image: "assets/images/math.jpg",
    questions: [
      { q: "ما نتيجة 7 + 5 ؟", options: ["10", "11", "12", "13"], correctIndex: 2 },
      { q: "ما ناتج 9 × 3 ؟", options: ["27", "18", "36", "24"], correctIndex: 0 },
      { q: "أكمل: 15 − 6 = ؟", options: ["11", "9", "7", "6"], correctIndex: 1 },
      { q: "كم عدد أضلاع المثلث؟", options: ["2", "3", "4", "5"], correctIndex: 1 },
      { q: "قيمة 100 ÷ 4 ؟", options: ["20", "25", "30", "40"], correctIndex: 1 },
      { q: "ما ناتج 5² ؟", options: ["10", "20", "25", "30"], correctIndex: 2 }
    ]
  },
  {
    id: "science",
    name: "العلوم",
    desc: "الطبيعة والفيزياء والكيمياء",
    image: "assets/images/science.jpg",
    questions: [
      { q: "الماء يغلي عند درجة:", options: ["50°", "75°", "90°", "100°"], correctIndex: 3 },
      { q: "الجسم المسؤول عن ضخ الدم:", options: ["الرئتان", "القلب", "الكبد", "المعدة"], correctIndex: 1 },
      { q: "غاز نتنفسه للحياة:", options: ["ثاني أكسيد الكربون", "النيتروجين", "الأكسجين", "الهيدروجين"], correctIndex: 2 },
      { q: "الذرة تتكون من:", options: ["بروتونات ونيوترونات وإلكترونات", "خلايا", "جزيئات ماء", "أملاح"], correctIndex: 0 },
      { q: "المادة التي تعادل حمضًا:", options: ["قاعدة", "ملح", "زيت", "سكر"], correctIndex: 0 }
    ]
  },
  {
    id: "history",
    name: "التاريخ",
    desc: "معلومات تاريخية مبسطة",
    image: "assets/images/history.jpg",
    questions: [
      { q: "سنة استقلال الجزائر:", options: ["1954", "1962", "1975", "1988"], correctIndex: 1 },
      { q: "عاصمة الدولة العباسية:", options: ["دمشق", "بغداد", "القاهرة", "الكوفة"], correctIndex: 1 },
      { q: "الحضارة الفرعونية قامت في:", options: ["العراق", "الهند", "مصر", "اليونان"], correctIndex: 2 },
      { q: "من هو ابن خلدون؟", options: ["شاعر", "فيلسوف", "مؤرخ", "طبيب"], correctIndex: 2 },
      { q: "عام الثورة الجزائرية بدأ في:", options: ["1954", "1962", "1945", "1932"], correctIndex: 0 }
    ]
  },
  {
    id: "geography",
    name: "الجغرافيا",
    desc: "كوكبنا وخرائطه",
    image: "assets/images/geography.jpg",
    questions: [
      { q: "أكبر قارة من حيث المساحة:", options: ["أفريقيا", "آسيا", "أوروبا", "أمريكا الشمالية"], correctIndex: 1 },
      { q: "أطول نهر في العالم:", options: ["الأمازون", "النيجر", "النيل", "اليانغتسي"], correctIndex: 2 },
      { q: "المحيط الذي يحد الجزائر شمالًا:", options: ["الهندي", "الهادئ", "الأطلسي", "المتوسط"], correctIndex: 3 },
      { q: "عدد قارات العالم:", options: ["5", "6", "7", "8"], correctIndex: 2 },
      { q: "أعلى جبل في العالم:", options: ["كيليمنجارو", "إيفرست", "مونت بلانك", "دينالي"], correctIndex: 1 }
    ]
  },
  {
    id: "islamic",
    name: "الإسلامية",
    desc: "أسئلة عامة في التربية الإسلامية",
    image: "assets/images/islamic.jpg",
    questions: [
      { q: "عدد الصلوات المفروضة في اليوم؟", options: ["ثلاث", "أربع", "خمس", "ست"], correctIndex: 2 },
      { q: "أول من أسلم من الصبيان:", options: ["علي بن أبي طالب", "عمر بن الخطاب", "عثمان بن عفان", "زيد بن حارثة"], correctIndex: 0 },
      { q: "شهر الصيام هو:", options: ["رجب", "شعبان", "رمضان", "شوال"], correctIndex: 2 },
      { q: "الزكاة ركن من أركان:", options: ["الإيمان", "الإسلام", "الإحسان", "الأخلاق"], correctIndex: 1 },
      { q: "مكان نزول الوحي:", options: ["غار حراء", "غار ثور", "المدينة", "بدر"], correctIndex: 0 },
      { q: "عدد أركان الإسلام:", options: ["أربعة", "خمسة", "ستة", "سبعة"], correctIndex: 1 }
    ]
  },
  {
    id: "english",
    name: "الإنجليزية",
    desc: "أسئلة بسيطة في اللغة الإنجليزية",
    image: "assets/images/english.jpg",
    questions: [
      { q: "ترجمة كلمة 'Book' هي:", options: ["قلم", "كتاب", "مدرسة", "باب"], correctIndex: 1 },
      { q: "جمع كلمة 'Child' هو:", options: ["Childs", "Childes", "Children", "Childrens"], correctIndex: 2 },
      { q: "صيغة الماضي لفعل 'Go':", options: ["Goes", "Went", "Gone", "Going"], correctIndex: 1 },
      { q: "لون 'Blue' يعني:", options: ["أحمر", "أخضر", "أزرق", "أصفر"], correctIndex: 2 },
      { q: "مقابل 'Hot' هو:", options: ["Warm", "Cold", "Cool", "Heat"], correctIndex: 1 },
      { q: "ضمير الغائب المفرد المذكر:", options: ["She", "He", "They", "We"], correctIndex: 1 }
    ]
  }
];
