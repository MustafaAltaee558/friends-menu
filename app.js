// ==========================================
// JavaScript Controller for Friends Cafe Menu
// ==========================================

// --- Menu Database (Fallback Defaults) ---
const defaultMenuItems = [
  // CATEGORY: Burgers & Meals (البركر والوجبات)
  {
    id: "b1",
    category: "burgers-meals",
    subcategory: "البركر الفاخر",
    name: "بركر لحم كلاسيك",
    desc: "لحم بقري مشوي طازج، مخلل، طماطم، خس، صوص فريندز المميّز",
    price: 4500
  },
  {
    id: "b2",
    category: "burgers-meals",
    subcategory: "البركر الفاخر",
    name: "بركر لحم بالجبن",
    desc: "لحم بقري، شريحة جبن شيدر غنية، طماطم، خس، صوص مميز",
    price: 5000
  },
  {
    id: "b3",
    category: "burgers-meals",
    subcategory: "البركر الفاخر",
    name: "بركر لحم جبن مشروم",
    desc: "لحم بقري، فطر فريش مشوّح، جبنة ذائبة، خضار وصوص خاص",
    price: 5500
  },
  {
    id: "b4",
    category: "burgers-meals",
    subcategory: "البركر الفاخر",
    name: "بركر لحم دبل",
    desc: "قطعتين من لحم البقر الفاخر، دبل جبن، خس، مخلل، صوص فريندز المبتكر",
    price: 6500
  },
  {
    id: "b5",
    category: "burgers-meals",
    subcategory: "البركر الفاخر",
    name: "بركر دجاج",
    desc: "صدر دجاج مشوي متوازن التتبيل، خس، صوص دجاج شهي",
    price: 4000
  },
  {
    id: "b6",
    category: "burgers-meals",
    subcategory: "البركر الفاخر",
    name: "بركر دجاج جبن",
    desc: "صدر دجاج مشوي، شريحة جبنة ذائبة، خس، طماطم، صوص فريندز",
    price: 4500
  },
  {
    id: "b7",
    category: "burgers-meals",
    subcategory: "البركر الفاخر",
    name: "ويست بركر",
    desc: "لحم بقر مشوي على الطريقة الغربية، صوص باربيكيو مدخن، حلقات البصل",
    price: 7000
  },
  {
    id: "m1",
    category: "burgers-meals",
    subcategory: "الوجبات الكاملة",
    name: "وجبة بركر دجاج كلاسيك",
    desc: "بركر دجاج، بطاطا مقرمشة، بيبسي وصوصات جانبية",
    price: 6000
  },
  {
    id: "m2",
    category: "burgers-meals",
    subcategory: "الوجبات الكاملة",
    name: "وجبة بركر لحم كلاسيك",
    desc: "بركر لحم كلاسيك، فنجر، مشروب غازي بارد وثومية",
    price: 6500
  },
  {
    id: "m3",
    category: "burgers-meals",
    subcategory: "الوجبات الكاملة",
    name: "وجبة بركر لحم بالجبن",
    desc: "بركر لحم جبن غني، أصابع بطاطا، علبة كولا، صوص الجبن",
    price: 7000
  },
  {
    id: "m4",
    category: "burgers-meals",
    subcategory: "الوجبات الكاملة",
    name: "وجبة بركر لحم دبل",
    desc: "بركر دبل الفخم، حصة بطاطا عائلية، مشروب غازي",
    price: 8000
  },
  {
    id: "m5",
    category: "burgers-meals",
    subcategory: "الوجبات الكاملة",
    name: "لغم بركر لحم",
    desc: "بركر لحم غني غارق بالجبنة السائلة والإضافات المميزة داخل صمون خاص",
    price: 7000
  },
  {
    id: "m6",
    category: "burgers-meals",
    subcategory: "الوجبات الكاملة",
    name: "ويست بركر وجبة",
    desc: "ساندويش ويست بركر الفخم مع فنجر وبيبسي منعش",
    price: 8000
  },
  {
    id: "m7",
    category: "burgers-meals",
    subcategory: "الوجبات الكاملة",
    name: "وجبة كرسبي دجاج",
    desc: "أصابع كرسبي مقرمشة مع بطاطا فنجر، صوص رانش وبيبسي",
    price: 6500
  },
  {
    id: "m8",
    category: "burgers-meals",
    subcategory: "الوجبات الكاملة",
    name: "وجبة زنجر",
    desc: "ساندويش زنجر دجاج حار مع بطاطا وبيبسي تبرّد قلبك",
    price: 6500
  },
  {
    id: "m9",
    category: "burgers-meals",
    subcategory: "الوجبات الكاملة",
    name: "وجبة تويستر",
    desc: "رول التويستر المقرمش المتبل مع فنجر وصوص خاص ومشروب",
    price: 6500
  },
  {
    id: "m10",
    category: "burgers-meals",
    subcategory: "الوجبات الكاملة",
    name: "وجبة سوبريم",
    desc: "سوبريم دجاج غني بالخضار والجبن، يقدم مع بطاطا وبيبسي",
    price: 7500
  },
  {
    id: "m11",
    category: "burgers-meals",
    subcategory: "الوجبات الكاملة",
    name: "وجبة سكالوب",
    desc: "صدر سكالوب دجاج مقرمش ذهبي مع فنجر ومقبلات وبيبسي",
    price: 6500
  },
  {
    id: "m12",
    category: "burgers-meals",
    subcategory: "الوجبات الكاملة",
    name: "وجبة فلر",
    desc: "وجبة دجاج فلر الفاخرة مع الصلصة والمقبلات والبطاطا",
    price: 6500
  },
  {
    id: "m13",
    category: "burgers-meals",
    subcategory: "الوجبات الكاملة",
    name: "وجبة فيلادلفيا لحم (فلا ديفيا)",
    desc: "شرائح لحم بقري مغطاة بالبصل والفلفل والموزاريلا مع فنجر وبيبسي",
    price: 8000
  },
  {
    id: "m14",
    category: "burgers-meals",
    subcategory: "الوجبات الكاملة",
    name: "وجبة فاهيتا دجاج",
    desc: "فاهيتا متبلة على الطريقة المكسيكية تقدم كوجبة كاملة ممتازة",
    price: 6500
  },
  {
    id: "m15",
    category: "burgers-meals",
    subcategory: "الوجبات الكاملة",
    name: "وجبة فريندز الخاصة",
    desc: "التشكيلة الكبرى الحصرية لزبائن فريندز المميزين مع كافة المرفقات",
    price: 10000
  },

  // CATEGORY: Sandwiches & Dishes (الساندويشات والأطباق)
  {
    id: "s1",
    category: "sandwiches-dishes",
    subcategory: "الساندويشات الغنية",
    name: "زنجر دجاج",
    desc: "صدر دجاج مقرمش حار وصوص زنجر شهي بالصمون",
    price: 4000
  },
  {
    id: "s2",
    category: "sandwiches-dishes",
    subcategory: "الساندويشات الغنية",
    name: "زنجر بالجبن",
    desc: "زنجر حار مغطى بطبقة سخية من جبنة شيدر الذائبة",
    price: 4500
  },
  {
    id: "s3",
    category: "sandwiches-dishes",
    subcategory: "الساندويشات الغنية",
    name: "زنجر سبايسي",
    desc: "لعشاق الفلفل الحار والجرعة الإضافية من التوابل النارية",
    price: 4000
  },
  {
    id: "s4",
    category: "sandwiches-dishes",
    subcategory: "الساندويشات الغنية",
    name: "سكالوب دجاج",
    desc: "صدر دجاج سكالوب مقلي بعناية مع الخس والمايونيز",
    price: 4000
  },
  {
    id: "s5",
    category: "sandwiches-dishes",
    subcategory: "الساندويشات الغنية",
    name: "سكالوب دجاج بالجبن",
    desc: "صدر سكالوب متبل مع جبنة شيدر كريمية ذائبة",
    price: 4500
  },
  {
    id: "s6",
    category: "sandwiches-dishes",
    subcategory: "الساندويشات الغنية",
    name: "كرسبي دجاج",
    desc: "أصابع دجاج كرسبي مقرمشة مع صوص رانش اللذيذ",
    price: 4000
  },
  {
    id: "s7",
    category: "sandwiches-dishes",
    subcategory: "الساندويشات الغنية",
    name: "كرسبي دجاج بالجبن",
    desc: "أصابع كرسبي مغلفة بالجبنة الذائبة مع الخضار الطازج",
    price: 4500
  },
  {
    id: "s8",
    category: "sandwiches-dishes",
    subcategory: "الساندويشات الغنية",
    name: "كرسبي دجاج مدخن",
    desc: "دجاج مقرمش مع صوص باربيكيو مدخن وجبنة شيدر",
    price: 4500
  },
  {
    id: "s9",
    category: "sandwiches-dishes",
    subcategory: "الساندويشات الغنية",
    name: "فاهيتا دجاج",
    desc: "دجاج فاهيتا مشوح مع البصل والفلفل الملون والبهارات المكسيكية",
    price: 4000
  },
  {
    id: "s10",
    category: "sandwiches-dishes",
    subcategory: "الساندويشات الغنية",
    name: "فاهيتا لحم",
    desc: "شرائح لحم بقري ممتازة مع الفلفل والبصل والجبن والصلصة",
    price: 6000
  },
  {
    id: "s11",
    category: "sandwiches-dishes",
    subcategory: "الساندويشات الغنية",
    name: "دجاج مكسيكي",
    desc: "دجاج مقطع مع صلصة مكسيكية حارة قليلاً وخضار طازج",
    price: 4500
  },
  {
    id: "s12",
    category: "sandwiches-dishes",
    subcategory: "الساندويشات الغنية",
    name: "فرانتشيسكو",
    desc: "دجاج مشوي، فطر فريش، جبنة قشقوان وصوص كريمي فاخر بالصمون",
    price: 4500
  },
  {
    id: "s13",
    category: "sandwiches-dishes",
    subcategory: "الساندويشات الغنية",
    name: "شيش طاووق",
    desc: "قطع شيش طاووق مشوية طرية مع الثومية والبطاطا والمخلل",
    price: 4000
  },
  {
    id: "s14",
    category: "sandwiches-dishes",
    subcategory: "الساندويشات الغنية",
    name: "تويستر",
    desc: "تويستر الدجاج المقرمش في رول تورتيلا رقيق مع صوص خاص",
    price: 4000
  },
  {
    id: "d1",
    category: "sandwiches-dishes",
    subcategory: "الأطباق الفاخرة",
    name: "طبق فاهيتا دجاج",
    desc: "صدر دجاج متبل مع الخضروات والبطاطا والخبز الحار",
    price: 9000
  },
  {
    id: "d2",
    category: "sandwiches-dishes",
    subcategory: "الأطباق الفاخرة",
    name: "طبق فيلادلفيا لحم (فلا ديفيا)",
    desc: "شرائح اللحم البقري الساخنة مغطاة بالفطر والجبنة السائحة",
    price: 12000
  },
  {
    id: "d3",
    category: "sandwiches-dishes",
    subcategory: "الأطباق الفاخرة",
    name: "طبق شيش طاووق",
    desc: "طبق شيش طاووق مشوي على الفحم مع المقبلات المشكلة والبطاطا",
    price: 8000
  },
  {
    id: "d4",
    category: "sandwiches-dishes",
    subcategory: "الأطباق الفاخرة",
    name: "طبق دجاج مكسيكي",
    desc: "صدور دجاج متبلة حارة تقدم مع بطاطا فنجر ومقبلات باردة",
    price: 9000
  },
  {
    id: "d5",
    category: "sandwiches-dishes",
    subcategory: "الأطباق الفاخرة",
    name: "طبق زنجر دجاج",
    desc: "قطع زنجر مقرمشة حارة تقدم كطبق مع المقبلات والثومية والبطاطا",
    price: 8000
  },
  {
    id: "d6",
    category: "sandwiches-dishes",
    subcategory: "الأطباق الفاخرة",
    name: "طبق سكالوب دجاج",
    desc: "صدور سكالوب ذهبية تقدم مع فنجر بطاطا وسلطات طازجة",
    price: 9000
  },
  {
    id: "d7",
    category: "sandwiches-dishes",
    subcategory: "الأطباق الفاخرة",
    name: "طبق ستيك دجاج",
    desc: "صدر دجاج ستيك مشوي يقدم مع الخضار المشوي والبطاطا المقلية",
    price: 9000
  },
  {
    id: "d8",
    category: "sandwiches-dishes",
    subcategory: "الأطباق الفاخرة",
    name: "طبق ستيك لحم",
    desc: "شريحة ستيك لحم بقري فاخر مشوي بالزبدة والروزمايري والبطاطا",
    price: 15000
  },
  {
    id: "d9",
    category: "sandwiches-dishes",
    subcategory: "الأطباق الفاخرة",
    name: "طبق كرسبي",
    desc: "أصابع كرسبي مقرمشة تقدم مع مقبلات، فنجر وخبز وصوص رانش",
    price: 9000
  },
  {
    id: "d10",
    category: "sandwiches-dishes",
    subcategory: "الأطباق الفاخرة",
    name: "طبق فنكر فرايزبيف",
    desc: "بطاطا فنجر مغطاة بالجبنة واللحم المفروم المتبل والهلابينو",
    price: 6000
  },
  {
    id: "d11",
    category: "sandwiches-dishes",
    subcategory: "الأطباق الفاخرة",
    name: "طبق كوردن بلو",
    desc: "لفائف الدجاج المحشية بالجبن والمرتديلا الذهبية مع البطاطا والسلطات",
    price: 15000
  },
  {
    id: "d12",
    category: "sandwiches-dishes",
    subcategory: "الأطباق الفاخرة",
    name: "طبق فريندز الفخم",
    desc: "الطبق الأكبر المليء باللحوم والكرسبي والبطاطا والمقبلات للجلسات الكبرى",
    price: 25000
  },

  // CATEGORY: Shawarma, Rizzo & Kentucky (الشاورما والريزو والكنتاكي)
  {
    id: "sh1",
    category: "shawarma-rizo",
    subcategory: "شاورما فريندز",
    name: "شاورما دجاج صمون",
    desc: "شاورما دجاج متبلة، مخلل وثومية في صمون دافئ",
    price: 2000
  },
  {
    id: "sh2",
    category: "shawarma-rizo",
    subcategory: "شاورما فريندز",
    name: "شاورما لحم صمون",
    desc: "شاورما لحم بقري بلدي مشوية، بصل، طماطم، طحينة بالصمون",
    price: 3000
  },
  {
    id: "sh3",
    category: "shawarma-rizo",
    subcategory: "شاورما فريندز",
    name: "صاج دجاج",
    desc: "شاورما دجاج ملفوفة بخبز الصاج الرقيق المحمص مع الثومية",
    price: 2500
  },
  {
    id: "sh4",
    category: "shawarma-rizo",
    subcategory: "شاورما فريندز",
    name: "صاج لحم",
    desc: "شاورما لحم غنية ملفوفة بخبز الصاج المحمص مع الطحينة والمخلل",
    price: 3500
  },
  {
    id: "sh5",
    category: "shawarma-rizo",
    subcategory: "شاورما فريندز",
    name: "وجبة صاج دجاج عربي",
    desc: "قطع صاج شاورما دجاج، بطاطا فنجر، ثومية، مخلل وسلطة",
    price: 5000
  },
  {
    id: "sh6",
    category: "shawarma-rizo",
    subcategory: "شاورما فريندز",
    name: "وجبة صاج لحم عربي",
    desc: "قطع صاج شاورما لحم، بطاطا مقرمشة، مخلل، طحينة ومقبلات",
    price: 6000
  },
  {
    id: "sh7",
    category: "shawarma-rizo",
    subcategory: "شاورما فريندز",
    name: "نصف نفر شاورما دجاج (200 غرام)",
    desc: "شاورما دجاج على الصحن مع ثومية وبطاطا وصمون",
    price: 7000
  },
  {
    id: "sh8",
    category: "shawarma-rizo",
    subcategory: "شاورما فريندز",
    name: "نصف نفر شاورما لحم (200 غرام)",
    desc: "شاورما لحم بقري على الصحن مع الخبز الحار والطماطم والمخلل",
    price: 10000
  },
  {
    id: "sh9",
    category: "shawarma-rizo",
    subcategory: "شاورما فريندز",
    name: "نصف نفر شاورما مشكل (200 غرام)",
    desc: "مزيج من شاورما اللحم والدجاج اللذيذة على الطريقة العربية",
    price: 8500
  },
  {
    id: "sh10",
    category: "shawarma-rizo",
    subcategory: "شاورما فريندز",
    name: "نفر شاورما دجاج (500 غرام)",
    desc: "نصف كيلو شاورما دجاج شهية مع البطاطا والصلصات والصمون",
    price: 13000
  },
  {
    id: "sh11",
    category: "shawarma-rizo",
    subcategory: "شاورما فريندز",
    name: "نفر شاورما لحم (500 غرام)",
    desc: "نصف كيلو شاورما لحم بقري مشوية مع البقدونس والبصل والطحينة",
    price: 17000
  },
  {
    id: "sh12",
    category: "shawarma-rizo",
    subcategory: "شاورما فريندز",
    name: "نفر شاورما مشكل (500 غرام)",
    desc: "نصف كيلو مشكل لحم ودجاج مع الإضافات كاملة",
    price: 15000
  },
  {
    id: "sh13",
    category: "shawarma-rizo",
    subcategory: "شاورما فريندز",
    name: "كيلو شاورما دجاج كامل",
    desc: "كيلو كامل من شاورما دجاج فريندز مع السرفيس والخبز والصلصات",
    price: 25000
  },
  {
    id: "sh14",
    category: "shawarma-rizo",
    subcategory: "شاورما فريندز",
    name: "كيلو شاورما لحم كامل",
    desc: "كيلو كامل من شاورما اللحم البقري الممتازة مع السرفيس والخبز الحار والطحينة",
    price: 32000
  },
  {
    id: "rz1",
    category: "shawarma-rizo",
    subcategory: "ريزو فريندز",
    name: "ريزو باربيكيو",
    desc: "أرز متبل مع صدر دجاج كرسبي مقطع وغارق بصوص باربيكيو مدخن",
    price: 5000
  },
  {
    id: "rz2",
    category: "shawarma-rizo",
    subcategory: "ريزو فريندز",
    name: "ريزو أعشاب",
    desc: "أرز فريندز العطري بصوص الأعشاب الخضراء وقطع الدجاج المقرمش",
    price: 5000
  },
  {
    id: "rz3",
    category: "shawarma-rizo",
    subcategory: "ريزو فريندز",
    name: "ريزو أوريجينال",
    desc: "أرز متبل تقليدي لذيذ مع الدجاج الكرسبي المقرمش والصوص الكلاسيكي",
    price: 5000
  },
  {
    id: "rz4",
    category: "shawarma-rizo",
    subcategory: "ريزو فريندز",
    name: "ريزو ديناميت",
    desc: "أرز ريزو مع الدجاج الكرسبي وصوص الديناميت الحار والشهير",
    price: 5000
  },
  {
    id: "rz5",
    category: "shawarma-rizo",
    subcategory: "ريزو فريندز",
    name: "ريزو مدخن",
    desc: "أرز بالتوابل المدخنة مع قطع دجاج بصوص سموكي شيدر",
    price: 5000
  },
  {
    id: "rz6",
    category: "shawarma-rizo",
    subcategory: "ريزو فريندز",
    name: "ريزو شاورما دجاج",
    desc: "أرز متبل شهي مغطى بطبقة سخية من شاورما دجاج فريندز المميّزة",
    price: 4000
  },
  {
    id: "rz7",
    category: "shawarma-rizo",
    subcategory: "ريزو فريندز",
    name: "ريزو شاورما لحم",
    desc: "أرز متبل مغطى بشاورما اللحم البقري وصوص الطحينة العطري",
    price: 5000
  },
  {
    id: "rz8",
    category: "shawarma-rizo",
    subcategory: "ريزو فريندز",
    name: "ريزو جبن",
    desc: "أرز متبل مع الدجاج الكرسبي وصوص الجبنة السائحة الدافئة",
    price: 5000
  },
  {
    id: "rz9",
    category: "shawarma-rizo",
    subcategory: "ريزو فريندز",
    name: "ريزو مكس",
    desc: "مزيج من الأرز وقطع الدجاج الكرسبي مغطاة بصوصين من اختيارك",
    price: 6000
  },
  {
    id: "rz10",
    category: "shawarma-rizo",
    subcategory: "ريزو فريندز",
    name: "ريزو فريندز الحصري",
    desc: "الريزو الأكبر مع تتبيلة الأرز الخاصة جداً وقطع اللحم أو الدجاج المتنوعة والصلصات",
    price: 6000
  },
  {
    id: "k1",
    category: "shawarma-rizo",
    subcategory: "الكنتاكي المقرمش",
    name: "وجبة كنتاكي 3 قطع",
    desc: "3 قطع دجاج بروستد ذهبي مقرمش مع بطاطس، ثومية، خبز وبيبسي",
    price: 7000
  },
  {
    id: "k2",
    category: "shawarma-rizo",
    subcategory: "الكنتاكي المقرمش",
    name: "وجبة كنتاكي 5 قطع",
    desc: "5 قطع دجاج بروستد مقرمش، بطاطا مقلية عائلية، ثومية، سلطة كول سلو ومشروب",
    price: 10000
  },
  {
    id: "k3",
    category: "shawarma-rizo",
    subcategory: "الكنتاكي المقرمش",
    name: "وجبة كنتاكي عائلية 8 قطع",
    desc: "8 قطع كنتاكي، بطاطس عائلية دبل، كول سلو، ثومية، خبز، وبيبسي لتر كامل",
    price: 16000
  },
  {
    id: "k4",
    category: "shawarma-rizo",
    subcategory: "الكنتاكي المقرمش",
    name: "وجبة كنتاكي عائلية 12 قطعة",
    desc: "12 قطعة كنتاكي مقرمش، بطاطس جامبو، ثومية، كول سلو عائلي، خبز، وبيبسي كبير",
    price: 24000
  },

  // CATEGORY: Pizza (البيتزا والصاج الإيطالي)
  {
    id: "pz1",
    category: "pizza",
    subcategory: "بيتزا فريندز المميزة",
    name: "بيتزا مارغريتا",
    desc: "عجينة إيطالية هشة مع صوص الطماطم الأصلي، جبنة الموزاريلا السائلة وأعشاب الأوريغانو",
    price: 5000
  },
  {
    id: "pz2",
    category: "pizza",
    subcategory: "بيتزا فريندز المميزة",
    name: "بيتزا خضروات",
    desc: "فلفل ملون، زيتون أسود، مشروم، بصل، طماطم وجبنة الموزاريلا الغنية",
    price: 6000
  },
  {
    id: "pz3",
    category: "pizza",
    subcategory: "بيتزا فريندز المميزة",
    name: "بيتزا دجاج فخمة",
    desc: "قطع صدر الدجاج المتبل والمشوي، فطر فريش، زيتون وجبنة الموزاريلا والتشيدر مع صوص الرانش",
    price: 7000
  },
  {
    id: "pz4",
    category: "pizza",
    subcategory: "بيتزا فريندز المميزة",
    name: "بيتزا لحم بقري",
    desc: "شرائح لحم بقري بلدي متبل، بصل، فلفل أخضر، فطر فريش والموزاريلا",
    price: 8000
  },
  {
    id: "pz5",
    category: "pizza",
    subcategory: "بيتزا فريندز المميزة",
    name: "بيتزا بيبروني",
    desc: "شرائح البيبروني البقري الفاخر مع صوص البيتزا الإيطالي وجبنة الموزاريلا الوفيرة",
    price: 7000
  },
  {
    id: "pz6",
    category: "pizza",
    subcategory: "بيتزا فريندز المميزة",
    name: "بيتزا فريندز الخاصة",
    desc: "مزيج غني من اللحم، الدجاج، البيبروني، الخضار المشكلة، دبل جبن مع صوص فريندز السري",
    price: 9000
  },
  {
    id: "pz7",
    category: "pizza",
    subcategory: "الصاج الإيطالي المحمص",
    name: "صاج إيطالي دجاج",
    desc: "شاورما دجاج بصوص القشقوان مغطاة بخبز الصاج المحمص والمحشو بالثومية والمخلل",
    price: 5000
  },
  {
    id: "pz8",
    category: "pizza",
    subcategory: "الصاج الإيطالي المحمص",
    name: "صاج إيطالي لحم",
    desc: "شاورما لحم غنية بالبصل والقشقوان ملفوفة ومحمصة تقدم مع مقبلات وطحينة",
    price: 6000
  },

  // CATEGORY: Appetizers & Salads (المقبلات والصلصات)
  {
    id: "ap1",
    category: "appetizers-salads",
    subcategory: "المقبلات الشرقية والغربية",
    name: "حمص بطحينة",
    desc: "حمص مطحون ناعم مع زيت الزيتون البكر والليمون الطازج",
    price: 3000
  },
  {
    id: "ap2",
    category: "appetizers-salads",
    subcategory: "المقبلات الشرقية والغربية",
    name: "متبل باذنجان",
    desc: "باذنجان مشوي على الفحم مخلوط بالطحينة والثوم والليمون",
    price: 3000
  },
  {
    id: "ap3",
    category: "appetizers-salads",
    subcategory: "المقبلات الشرقية والغربية",
    name: "سلطة سيزر دجاج",
    desc: "خس، قطع دجاج مشوي، خبز محمص كروتون، جبن بارميزان وصوص السيزر الفاخر",
    price: 5000
  },
  {
    id: "ap4",
    category: "appetizers-salads",
    subcategory: "المقبلات الشرقية والغربية",
    name: "سلطة يونانية",
    desc: "طماطم، خيار، فلفل أخضر، بصل، زيتون أسود وجبنة فيتا الغنية مع زيت زيتون وأوريغانو",
    price: 4000
  },
  {
    id: "ap5",
    category: "appetizers-salads",
    subcategory: "المقبلات الشرقية والغربية",
    name: "طبق مقبلات مشكل",
    desc: "تشكيلة من حمص، متبل، سلطة جرجير، تبولة، وسلطات فريندز المميزة",
    price: 5000
  },
  {
    id: "ap6",
    category: "appetizers-salads",
    subcategory: "المقبلات الشرقية والغربية",
    name: "بطاطا فنجر مقرمشة",
    desc: "أصابع بطاطس مقلية ذهبية ومتبلة ببهارات فريندز",
    price: 2500
  },
  {
    id: "ap7",
    category: "appetizers-salads",
    subcategory: "المقبلات الشرقية والغربية",
    name: "بطاطا مع الجبن",
    desc: "أصابع بطاطس ذهبية مغطاة بصوص جبن الشيدر الكريمي الساخن",
    price: 4000
  },
  {
    id: "ap8",
    category: "appetizers-salads",
    subcategory: "المقبلات الشرقية والغربية",
    name: "أصابع جبنة موزاريلا",
    desc: "5 أصابع موزاريلا مقلية مقرمشة ومطاطية تقدم مع صوص باربيكيو",
    price: 4500
  },
  {
    id: "ap9",
    category: "appetizers-salads",
    subcategory: "المقبلات الشرقية والغربية",
    name: "حلقات البصل المقرمشة",
    desc: "حلقات بصل مغلفة بالبقسماط المقرمش الذهبي تقدم مع صوص حار وحلو",
    price: 3500
  },
  {
    id: "ap10",
    category: "appetizers-salads",
    subcategory: "الصلصات الإضافية",
    name: "صوص فريندز المميّز",
    desc: "الخلطة السرية الحصرية للمطعم",
    price: 1000
  },
  {
    id: "ap11",
    category: "appetizers-salads",
    subcategory: "الصلصات الإضافية",
    name: "ثومية / كاتشب / مايونيز",
    desc: "حصة إضافية من صوصات التجهيز",
    price: 500
  },

  // CATEGORY: Mojitos & Drinks (المشروبات والموهيتو)
  {
    id: "dr1",
    category: "mojitos-smoothies",
    subcategory: "موهيتو منعش",
    name: "موهيتو كلاسيك ليمون ونعناع",
    desc: "مزيج منعش من الليمون الأخضر، أوراق النعناع الطازجة، الصودا والثلج المجروش",
    price: 3500
  },
  {
    id: "dr2",
    category: "mojitos-smoothies",
    subcategory: "موهيتو منعش",
    name: "موهيتو فراولة",
    desc: "صودا، ليمون، نعناع مع صوص الفراولة الطبيعي المنعش",
    price: 4000
  },
  {
    id: "dr3",
    category: "mojitos-smoothies",
    subcategory: "موهيتو منعش",
    name: "موهيتو بلو لاغون",
    desc: "موهيتو أزرق مميز بنكهة كوراساو الزرقاء مع الليمون والنعناع المنعش",
    price: 4000
  },
  {
    id: "dr4",
    category: "mojitos-smoothies",
    subcategory: "السموذي والكوكتيل البارد",
    name: "سموذي مانجو فريش",
    desc: "عصير مانجو طبيعي مثلج ومخفوق بقوام كريمي غني",
    price: 4500
  },
  {
    id: "dr5",
    category: "mojitos-smoothies",
    subcategory: "السموذي والكوكتيل البارد",
    name: "سموذي فراولة فريش",
    desc: "فراولة طبيعية مثلجة ومخفوقة بلمسة فنية منعشة",
    price: 4500
  },
  {
    id: "dr6",
    category: "mojitos-smoothies",
    subcategory: "ميلك شيك فاخر",
    name: "ميلك شيك أوريو",
    desc: "بسكويت أوريو مخفوق مع حليب بارد، آيس كريم فانيليا وكريمة مخفوقة",
    price: 5000
  },
  {
    id: "dr7",
    category: "mojitos-smoothies",
    subcategory: "ميلك شيك فاخر",
    name: "ميلك شيك نوتيلا",
    desc: "شوكولاتة نوتيلا أصلية مخفوقة مع آيس كريم حليب بارد وكريمة كاكاو",
    price: 5000
  },
  {
    id: "dr8",
    category: "mojitos-smoothies",
    subcategory: "ميلك شيك فاخر",
    name: "ميلك شيك لوتس",
    desc: "زبدة لوتس وبسكويت لوتس مخفوق مع آيس كريم وحليب وكريمة كراميل",
    price: 5000
  },
  {
    id: "dr9",
    category: "mojitos-smoothies",
    subcategory: "عصائر طبيعية فريش",
    name: "عصير برتقال فريش",
    desc: "برتقال طبيعي معصور طازج بدون أي إضافات",
    price: 3500
  },
  {
    id: "dr10",
    category: "mojitos-smoothies",
    subcategory: "عصائر طبيعية فريش",
    name: "عصير رمان فريش",
    desc: "عصير رمان طبيعي طازج منعش وحامض حلو متوازن",
    price: 4000
  },
  {
    id: "dr11",
    category: "mojitos-smoothies",
    subcategory: "مشروبات غازية ومياه",
    name: "بيبسي / سفن أب / ميرندا قوطية",
    desc: "مشروبات غازية باردة منعشة لتكتمل بها متعة الوجبة",
    price: 1000
  },
  {
    id: "dr12",
    category: "mojitos-smoothies",
    subcategory: "مشروبات غازية ومياه",
    name: "مياه معدنية صغيرة",
    desc: "مياه نقية معقمة وباردة",
    price: 500
  },
  {
    id: "dr13",
    category: "mojitos-smoothies",
    subcategory: "مشروبات ساخنة",
    name: "قهوة إسبريسو",
    desc: "سينجل شوت قهوة إسبريسو غنية ومكثفة بنكهة إيطالية مركزة",
    price: 2500
  },
  {
    id: "dr14",
    category: "mojitos-smoothies",
    subcategory: "مشروبات ساخنة",
    name: "كابتشينو فاخر",
    desc: "إسبريسو غني مع حليب دافئ ورغوة حليب ناعمة يعلوها مسحوق الكاكاو",
    price: 3500
  },
  {
    id: "dr15",
    category: "mojitos-smoothies",
    subcategory: "مشروبات ساخنة",
    name: "كافيه لاتيه",
    desc: "إسبريسو إيطالي مخفف مع حليب ساخن كريمي الملمس",
    price: 3500
  },
  {
    id: "dr16",
    category: "mojitos-smoothies",
    subcategory: "مشروبات ساخنة",
    name: "قهوة تركية بالهيل",
    desc: "قهوة تركية ممتازة مطهوة على الرمل بنكهة الهيل العطري الفاخر",
    price: 2000
  },

  // CATEGORY: Desserts (الحلويات والوافل والكريب)
  {
    id: "ds1",
    category: "waffles-crepes-cakes",
    subcategory: "الوافل البلجيكي المقرمش",
    name: "وافل نوتيلا فواكه",
    desc: "وافل بلجيكي دافئ ومقرمش مغطى بنوتيلا بلجيكية غنية وفواكه طازجة (موز، فراولة)",
    price: 5000
  },
  {
    id: "ds2",
    category: "waffles-crepes-cakes",
    subcategory: "الوافل البلجيكي المقرمش",
    name: "وافل بلجيكي كلاسيك",
    desc: "وافل مقرمش مع زبدة العسل الطبيعي وصوص القيقب وقطع الفراولة",
    price: 4500
  },
  {
    id: "ds3",
    category: "waffles-crepes-cakes",
    subcategory: "الكريب الفرنسي الفاخر",
    name: "كريب شوكولاتة نوتيلا",
    desc: "كريب فرنسي رقيق محشو بنوتيلا وشوكولاتة بلجيكية داكنة وبيضاء",
    price: 4500
  },
  {
    id: "ds4",
    category: "waffles-crepes-cakes",
    subcategory: "الكريب الفرنسي الفاخر",
    name: "كريب فواكه مشكل",
    desc: "كريب محشو بقطع فواكه موسمية، مغطى بصوص كراميل ناعم ونوتيلا عسلية",
    price: 5500
  },
  {
    id: "ds5",
    category: "waffles-crepes-cakes",
    subcategory: "الكريب الفرنسي الفاخر",
    name: "كريب فوتشيني مع الآيس كريم",
    desc: "شرائط كريب رقيقة مثل الفوتشيني مع صوص شوكولاتة مشكل وبول آيس كريم فانيليا",
    price: 6000
  },
  {
    id: "ds6",
    category: "waffles-crepes-cakes",
    subcategory: "الحلويات والكيك الفاخر",
    name: "مولتن كيك الشوكولاتة",
    desc: "كيك دافئ محشو بشوكولاتة سائلة تتدفق عند الفتح تقدم مع بول آيس كريم",
    price: 5000
  },
  {
    id: "ds7",
    category: "waffles-crepes-cakes",
    subcategory: "الحلويات والكيك الفاخر",
    name: "تشيز كيك لوتس",
    desc: "تشيز كيك بارد كريمي ناعم مغطى بصوص زبدة لوتس وبسكويت مطحون",
    price: 5000
  },
  {
    id: "ds8",
    category: "waffles-crepes-cakes",
    subcategory: "الحلويات والكيك الفاخر",
    name: "تشيز كيك فراولة",
    desc: "قاعدة بسكويت مقرمش، طبقة جبن كريمي غنية، مغطى بصوص الفراولة الطبيعي القطع",
    price: 5000
  },
  {
    id: "ds9",
    category: "waffles-crepes-cakes",
    subcategory: "الحلويات والكيك الفاخر",
    name: "سوفليه الشوكولاتة",
    desc: "سوفليه دافئ ومخبوز بنواة شوكولاتة سائلة طازجة ونكهة كاكاو خام",
    price: 4500
  },
  {
    id: "ds10",
    category: "waffles-crepes-cakes",
    subcategory: "الحلويات والكيك الفاخر",
    name: "بول آيس كريم فانيليا / كاكاو",
    desc: "حصة آيس كريم كريمية مثلجة ومحببة",
    price: 1500
  }
];

// --- Persistent State Variables ---
let menuItems = [];
let adminPin = "1234";
let deliveryFee = 2000;
let whatsappNumber = "9647701234567";

let cart = {}; // Store data as { name: { id, price, qty } }
let activeCategory = "all";
let searchQuery = "";
let orderType = "delivery"; // delivery, takeaway, dine-in
let adminActiveTab = "settings"; // settings, meals
let adminMealSearchQuery = "";

// --- DOM Elements ---
const splashScreen = document.getElementById("splash-screen");
const searchInput = document.getElementById("searchInput");
const categoriesNav = document.getElementById("categoriesNav");
const menuContainer = document.getElementById("menu-container");
const cartBar = document.getElementById("cart-bar");
const cartBadge = document.getElementById("cartBadge");
const cartTotalVal = document.getElementById("cartTotalVal");
const clearCartBtn = document.getElementById("clearCartBtn");
const viewOrderBtn = document.getElementById("viewOrderBtn");
const cartModal = document.getElementById("cartModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalItemsList = document.getElementById("modalItemsList");
const typeTabBtns = document.querySelectorAll(".type-tab-btn");
const cancelBtn = document.getElementById("cancelBtn");
const submitOrderBtn = document.getElementById("submitOrderBtn");
const toast = document.getElementById("toast");
const toastText = document.getElementById("toastText");
const toastIcon = document.getElementById("toastIcon");

const receiptSubtotal = document.getElementById("receiptSubtotal");
const receiptDelivery = document.getElementById("receiptDelivery");
const receiptDeliveryRow = document.getElementById("receiptDeliveryRow");
const receiptTotal = document.getElementById("receiptTotal");

const custNameInput = document.getElementById("custName");
const custPhoneInput = document.getElementById("custPhone");
const custAddressInput = document.getElementById("custAddress");
const custTableInput = document.getElementById("custTable");
const custNotesInput = document.getElementById("custNotes");

const phoneGroup = document.getElementById("phoneGroup");
const addressGroup = document.getElementById("addressGroup");
const tableGroup = document.getElementById("tableGroup");

// --- Admin DOM Elements ---
const adminBtn = document.getElementById("adminBtn");
const adminLoginModal = document.getElementById("adminLoginModal");
const closeLoginModalBtn = document.getElementById("closeLoginModalBtn");
const cancelLoginBtn = document.getElementById("cancelLoginBtn");
const submitLoginBtn = document.getElementById("submitLoginBtn");
const adminPinInput = document.getElementById("adminPinInput");

const adminDashboardModal = document.getElementById("adminDashboardModal");
const closeDashboardModalBtn = document.getElementById("closeDashboardModalBtn");
const tabSettingsBtn = document.getElementById("tabSettingsBtn");
const tabMealsBtn = document.getElementById("tabMealsBtn");

const adminSettingsSection = document.getElementById("adminSettingsSection");
const adminMealsSection = document.getElementById("adminMealsSection");

const adminPhoneInput = document.getElementById("adminPhone");
const adminDeliveryFeeInput = document.getElementById("adminDeliveryFee");
const adminNewPinInput = document.getElementById("adminNewPin");
const saveSettingsBtn = document.getElementById("saveSettingsBtn");

const mealFormTitle = document.getElementById("mealFormTitle");
const adminMealIdInput = document.getElementById("adminMealId");
const adminMealNameInput = document.getElementById("adminMealName");
const adminMealPriceInput = document.getElementById("adminMealPrice");
const adminMealCategoryInput = document.getElementById("adminMealCategory");
const adminMealSubcategoryInput = document.getElementById("adminMealSubcategory");
const adminMealDescInput = document.getElementById("adminMealDesc");
const clearMealFormBtn = document.getElementById("clearMealFormBtn");
const saveMealBtn = document.getElementById("saveMealBtn");

const adminSearchMealInput = document.getElementById("adminSearchMealInput");
const adminMealsScrollList = document.getElementById("adminMealsScrollList");
const footerPhoneDisplay = document.getElementById("footerPhoneDisplay");

// --- Loading Persisted State ---
function loadPersistedData() {
  // Menu items load
  const storedMenu = localStorage.getItem("friends_menu_items");
  if (storedMenu) {
    try {
      menuItems = JSON.parse(storedMenu);
    } catch(e) {
      menuItems = [...defaultMenuItems];
    }
  } else {
    menuItems = [...defaultMenuItems];
    localStorage.setItem("friends_menu_items", JSON.stringify(menuItems));
  }

  // Settings load
  const storedSettings = localStorage.getItem("friends_settings");
  if (storedSettings) {
    try {
      const settings = JSON.parse(storedSettings);
      adminPin = settings.pin || "1234";
      deliveryFee = settings.deliveryFee !== undefined ? Number(settings.deliveryFee) : 2000;
      whatsappNumber = settings.whatsappNumber || "9647701234567";
    } catch(e) {}
  } else {
    saveSettingsToStorage();
  }

  // Format WhatsApp Link in Footer
  updateFooterDisplay();
}

function saveSettingsToStorage() {
  const settings = {
    pin: adminPin,
    deliveryFee: deliveryFee,
    whatsappNumber: whatsappNumber
  };
  localStorage.setItem("friends_settings", JSON.stringify(settings));
}

function updateFooterDisplay() {
  if (footerPhoneDisplay) {
    // Format whatsappNumber for display (e.g. 9647701234567 -> 0770 123 4567)
    let displayPhone = whatsappNumber;
    if (whatsappNumber.startsWith("964")) {
      displayPhone = "0" + whatsappNumber.substring(3);
    }
    // Add spacing for nice display
    if (displayPhone.length === 11) {
      displayPhone = displayPhone.substring(0, 4) + " " + displayPhone.substring(4, 7) + " " + displayPhone.substring(7);
    }
    footerPhoneDisplay.innerText = displayPhone;
    footerPhoneDisplay.href = `tel:${displayPhone.replace(/\s+/g, '')}`;
  }
}

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  // Load data from LocalStorage
  loadPersistedData();

  // Hide splash screen after a short delay
  setTimeout(() => {
    splashScreen.style.opacity = "0";
    splashScreen.style.transform = "scale(1.05)";
    splashScreen.style.pointerEvents = "none";
    setTimeout(() => {
      splashScreen.style.visibility = "hidden";
    }, 600);
  }, 1500);

  // Initial Menu Render
  renderMenu();

  // Setup Event Listeners
  setupEventListeners();
});

// --- Event Listeners Configuration ---
function setupEventListeners() {
  // Real-time search
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderMenu();
  });

  // Category selection click
  categoriesNav.addEventListener("click", (e) => {
    const targetButton = e.target.closest(".tab-btn");
    if (!targetButton) return;

    // Toggle active state in UI
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    targetButton.classList.add("active");

    // Filter menu
    activeCategory = targetButton.getAttribute("data-category");
    renderMenu();
  });

  // Cart quantity controls modal click wrapper
  modalItemsList.addEventListener("click", (e) => {
    const btn = e.target.closest(".qty-btn");
    if (!btn) return;

    const itemName = btn.getAttribute("data-name");
    const action = btn.getAttribute("data-action");

    if (action === "plus") {
      changeQuantity(itemName, 1);
    } else if (action === "minus") {
      changeQuantity(itemName, -1);
    }
  });

  // Cart bar buttons
  clearCartBtn.addEventListener("click", clearCart);
  viewOrderBtn.addEventListener("click", openCartModal);

  // Modal close trigger
  closeModalBtn.addEventListener("click", closeCartModal);
  cancelBtn.addEventListener("click", closeCartModal);

  // Close modal when clicking background overlay
  cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) closeCartModal();
  });

  // Order Type selector clicks
  typeTabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      typeTabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      orderType = btn.getAttribute("data-type");
      updateFormFields();
      recalculateTotals();
    });
  });

  // Checkout submission
  submitOrderBtn.addEventListener("click", submitOrder);

  // --- Admin Event Listeners ---
  adminBtn.addEventListener("click", () => {
    adminPinInput.value = "";
    adminLoginModal.classList.add("active");
    setTimeout(() => adminPinInput.focus(), 150);
  });

  closeLoginModalBtn.addEventListener("click", () => adminLoginModal.classList.remove("active"));
  cancelLoginBtn.addEventListener("click", () => adminLoginModal.classList.remove("active"));
  
  submitLoginBtn.addEventListener("click", handleAdminLogin);
  adminPinInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleAdminLogin();
  });

  // Dashboard modals close
  closeDashboardModalBtn.addEventListener("click", () => adminDashboardModal.classList.remove("active"));
  adminDashboardModal.addEventListener("click", (e) => {
    if (e.target === adminDashboardModal) adminDashboardModal.classList.remove("active");
  });

  // Dashboard tab selectors
  tabSettingsBtn.addEventListener("click", () => switchAdminTab("settings"));
  tabMealsBtn.addEventListener("click", () => switchAdminTab("meals"));

  // Save general settings
  saveSettingsBtn.addEventListener("click", saveGeneralSettings);

  // Meal Form buttons
  clearMealFormBtn.addEventListener("click", clearMealForm);
  saveMealBtn.addEventListener("click", saveMealData);

  // Live search in admin meals list
  adminSearchMealInput.addEventListener("input", (e) => {
    adminActiveMealSearch(e.target.value);
  });
}

// --- Menu Rendering Engine ---
function renderMenu() {
  menuContainer.innerHTML = "";

  // 1. Filter items based on Category & Search
  const filtered = menuItems.filter(item => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch = searchQuery === "" || 
      item.name.toLowerCase().includes(searchQuery) ||
      item.desc.toLowerCase().includes(searchQuery) ||
      (item.subcategory && item.subcategory.toLowerCase().includes(searchQuery));
    return matchesCategory && matchesSearch;
  });

  // Handle zero results
  if (filtered.length === 0) {
    menuContainer.innerHTML = `
      <div class="no-results" style="display: block;">
        <div class="no-results-icon">🔍</div>
        <div>عذراً، لم نجد أي وجبة تطابق بحثك.</div>
        <div style="font-size:12px; color:var(--cream-dim); margin-top:8px;">تأكد من كتابة الكلمة بشكل صحيح (مثال: بركر، كريب، موهيتو)</div>
      </div>
    `;
    return;
  }

  // Get unique categories present in the filtered result
  const categoriesPresent = [...new Set(filtered.map(i => i.category))];

  // Map category code to Display Name and order
  const categoryMeta = {
    "burgers-meals": { ar: "البركر والوجبات", en: "Burgers & Platters" },
    "sandwiches-dishes": { ar: "الساندويشات والأطباق الغنية", en: "Sandwiches & Dishes" },
    "shawarma-rizo": { ar: "الشاورما والريزو والكنتاكي", en: "Shawarma & Rizzo" },
    "pizza": { ar: "البيتزا والصاج الإيطالي", en: "Pizza & Italian Saj" },
    "appetizers-salads": { ar: "المقبلات والصلصات الطازجة", en: "Appetizers & Salads" },
    "mojitos-smoothies": { ar: "المشروبات والموهيتو المنعش", en: "Drinks & Mojitos" },
    "waffles-crepes-cakes": { ar: "الحلويات والوافل والكريب الفاخر", en: "Desserts & Crepes" }
  };

  categoriesPresent.forEach(catCode => {
    const catItems = filtered.filter(i => i.category === catCode);
    const meta = categoryMeta[catCode] || { ar: catCode, en: "" };

    // Create Category Section structure
    const sectionEl = document.createElement("section");
    sectionEl.className = "section";

    const secHeadEl = document.createElement("div");
    secHeadEl.className = "sec-head";
    secHeadEl.innerHTML = `
      <span class="sec-title">${meta.ar}</span>
      <span class="sec-en">${meta.en}</span>
      <span class="sec-rule"></span>
    `;
    sectionEl.appendChild(secHeadEl);

    // Group by subcategory
    const subcategories = [...new Set(catItems.map(i => i.subcategory))];

    subcategories.forEach(subcat => {
      const subcatItems = catItems.filter(i => i.subcategory === subcat);

      // Subcategory header (if it has a name)
      if (subcat) {
        const subcatTitleEl = document.createElement("h4");
        subcatTitleEl.style.fontSize = "14px";
        subcatTitleEl.style.color = "var(--cream-dim)";
        subcatTitleEl.style.margin = "15px 0 10px";
        subcatTitleEl.style.fontWeight = "700";
        subcatTitleEl.style.borderBottom = "1px solid rgba(255, 255, 255, 0.03)";
        subcatTitleEl.style.paddingBottom = "4px";
        subcatTitleEl.innerText = subcat;
        sectionEl.appendChild(subcatTitleEl);
      }

      // Create Grid container
      const gridEl = document.createElement("div");
      gridEl.className = "items-grid";

      subcatItems.forEach(item => {
        const cardEl = document.createElement("div");
        cardEl.className = "item-card";
        cardEl.innerHTML = `
          <div class="item-header">
            <div class="item-info">
              <div class="item-name">${item.name}</div>
              <div class="item-desc">${item.desc}</div>
            </div>
          </div>
          <div class="item-footer">
            <div class="item-price-tag">
              ${formatPrice(item.price)}
              <span class="curr">د.ع</span>
            </div>
            <button class="add-btn" onclick="addToCart('${item.name.replace(/'/g, "\\'")}', ${item.price})">
              <i>+</i> أضف للطلب
            </button>
          </div>
        `;
        gridEl.appendChild(cardEl);
      });

      sectionEl.appendChild(gridEl);
    });

    menuContainer.appendChild(sectionEl);
  });
}

// Helper to format prices
function formatPrice(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// --- Cart Actions ---
window.addToCart = function(name, price) {
  if (cart[name]) {
    cart[name].qty += 1;
  } else {
    cart[name] = { price: price, qty: 1 };
  }

  showToast(`تم إضافة "${name}" إلى سلتك`, "🛒");
  updateCartBar();

  // Add visual pop animation
  const cartIconBox = document.getElementById("cartBarIcon");
  if (cartIconBox) {
    cartIconBox.classList.remove("cart-shake");
    void cartIconBox.offsetWidth; // trigger reflow
    cartIconBox.classList.add("cart-shake");
  }
};

function changeQuantity(name, amount) {
  if (!cart[name]) return;

  cart[name].qty += amount;
  if (cart[name].qty <= 0) {
    delete cart[name];
    showToast(`تم إزالة "${name}" من السلة`, "🗑️");
  }

  updateCartBar();
  renderCartModal();
  recalculateTotals();

  // If cart is empty, close modal automatically
  if (Object.keys(cart).length === 0) {
    closeCartModal();
  }
}

function clearCart() {
  cart = {};
  showToast("تم تفريغ السلة بنجاح", "🗑️");
  updateCartBar();
  closeCartModal();
}

function updateCartBar() {
  const itemNames = Object.keys(cart);
  let totalCount = 0;
  let totalPrice = 0;

  itemNames.forEach(name => {
    totalCount += cart[name].qty;
    totalPrice += cart[name].price * cart[name].qty;
  });

  if (totalCount > 0) {
    cartBar.classList.add("active");
    cartBadge.innerText = totalCount;
    cartTotalVal.innerText = `${formatPrice(totalPrice)} د.ع`;
  } else {
    cartBar.classList.remove("active");
  }
}

// --- Cart Checkout Modal Management ---
function openCartModal() {
  renderCartModal();
  updateFormFields();
  recalculateTotals();
  cartModal.classList.add("active");
}

function closeCartModal() {
  cartModal.classList.remove("active");
}

function renderCartModal() {
  modalItemsList.innerHTML = "";
  const items = Object.keys(cart);

  items.forEach(name => {
    const item = cart[name];
    const itemRow = document.createElement("div");
    itemRow.className = "modal-cart-item";
    itemRow.innerHTML = `
      <div class="cart-item-info">
        <div class="cart-item-name">${name}</div>
        <div class="cart-item-price">${formatPrice(item.price * item.qty)} د.ع</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" data-name="${name.replace(/'/g, "\\'")}" data-action="plus">+</button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" data-name="${name.replace(/'/g, "\\'")}" data-action="minus">-</button>
      </div>
    `;
    modalItemsList.appendChild(itemRow);
  });
}

function updateFormFields() {
  phoneGroup.style.display = "block";
  addressGroup.style.display = "block";
  tableGroup.style.display = "none";

  custPhoneInput.required = true;
  custAddressInput.required = true;
  custTableInput.required = false;

  if (orderType === "dine-in") {
    phoneGroup.style.display = "none";
    addressGroup.style.display = "none";
    tableGroup.style.display = "block";

    custPhoneInput.required = false;
    custAddressInput.required = false;
    custTableInput.required = true;
  } else if (orderType === "takeaway") {
    addressGroup.style.display = "none";
    custAddressInput.required = false;
  }
}

function recalculateTotals() {
  let subtotal = 0;
  Object.keys(cart).forEach(name => {
    subtotal += cart[name].price * cart[name].qty;
  });

  receiptSubtotal.innerText = `${formatPrice(subtotal)} د.ع`;

  let grandTotal = subtotal;

  if (orderType === "delivery") {
    receiptDeliveryRow.style.display = "flex";
    receiptDelivery.innerText = `${formatPrice(deliveryFee)} د.ع`;
    grandTotal += deliveryFee;
  } else {
    receiptDeliveryRow.style.display = "none";
  }

  receiptTotal.innerText = `${formatPrice(grandTotal)} د.ع`;
}

// --- Order Submission ---
function submitOrder() {
  const name = custNameInput.value.trim();
  const phone = custPhoneInput.value.trim();
  const address = custAddressInput.value.trim();
  const table = custTableInput.value.trim();
  const notes = custNotesInput.value.trim();

  if (!name) {
    alert("الرجاء إدخال الاسم الكريم");
    custNameInput.focus();
    return;
  }

  if (orderType === "delivery" && (!phone || !address)) {
    alert("الرجاء إدخال رقم الموبايل والعنوان بالتفصيل للتوصيل");
    if (!phone) custPhoneInput.focus();
    else custAddressInput.focus();
    return;
  }

  if (orderType === "takeaway" && !phone) {
    alert("الرجاء إدخال رقم الموبايل لتجهيز الطلب");
    custPhoneInput.focus();
    return;
  }

  if (orderType === "dine-in" && !table) {
    alert("الرجاء إدخال رقم الطاولة");
    custTableInput.focus();
    return;
  }

  let subtotal = 0;
  let itemsMessage = "";
  Object.keys(cart).forEach(name => {
    const item = cart[name];
    subtotal += item.price * item.qty;
    itemsMessage += `[ ${item.qty} ] × *${name}* (${formatPrice(item.price * item.qty)} د.ع)\n`;
  });

  let grandTotal = subtotal;
  let orderTypeAr = "";

  if (orderType === "delivery") {
    orderTypeAr = "🛵 توصيل خارجي";
    grandTotal += deliveryFee;
  } else if (orderType === "takeaway") {
    orderTypeAr = "🛍️ سفري (استلام من المطعم)";
  } else {
    orderTypeAr = "🪑 داخل الصالة";
  }

  // Generate unique Order reference
  const orderId = "FR-" + Math.floor(1000 + Math.random() * 9000);

  // Format WhatsApp message cleanly
  let waMessage = `*🔴 طلب جديد - مطعم فريندز 🔴*\n`;
  waMessage += `رقم الطلب: #${orderId}\n`;
  waMessage += `━━━━━━━━━━━━━━━━━━\n`;
  waMessage += `ℹ️ *معلومات الزبون والطلب:*\n`;
  waMessage += `👤 *الاسم:* ${name}\n`;
  if (orderType === "dine-in") {
    waMessage += `🪑 *رقم الطاولة:* ${table}\n`;
  } else {
    waMessage += `📞 *الموبايل:* ${phone}\n`;
    if (orderType === "delivery") {
      waMessage += `📍 *العنوان:* ${address}\n`;
    }
  }
  waMessage += `⚡ *نوع الطلب:* ${orderTypeAr}\n`;
  waMessage += `━━━━━━━━━━━━━━━━━━\n`;
  waMessage += `🍳 *الوجبات المطلوبة للمطبخ:*\n${itemsMessage}`;
  if (notes) {
    waMessage += `📝 *ملاحظة خاصة:* ${notes}\n`;
  }
  waMessage += `━━━━━━━━━━━━━━━━━━\n`;
  waMessage += `💵 *تفاصيل الحساب:*\n`;
  waMessage += `• مجموع الوجبات: ${formatPrice(subtotal)} د.ع\n`;
  if (orderType === "delivery") {
    waMessage += `• أجور التوصيل: ${formatPrice(deliveryFee)} د.ع\n`;
  }
  waMessage += `• *المجموع النهائي: ${formatPrice(grandTotal)} د.ع*\n`;
  waMessage += `━━━━━━━━━━━━━━━━━━\n`;
  waMessage += `شكراً لاختياركم كافيه ومطعم فريندز 🌸`;

  const waUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(waMessage)}`;
  window.open(waUrl, "_blank");

  showToast("تم تحويل طلبك للواتساب بنجاح!", "✅");
  cart = {};
  updateCartBar();
  closeCartModal();
}

// --- Admin Controls & Dashboard Management ---

function handleAdminLogin() {
  const enteredPin = adminPinInput.value.trim();
  if (enteredPin === adminPin) {
    adminLoginModal.classList.remove("active");
    openAdminDashboard();
  } else {
    alert("الرمز السري غير صحيح!");
    adminPinInput.value = "";
    adminPinInput.focus();
  }
}

function openAdminDashboard() {
  adminDashboardModal.classList.add("active");
  switchAdminTab("settings");
}

function switchAdminTab(tab) {
  adminActiveTab = tab;
  if (tab === "settings") {
    tabSettingsBtn.classList.add("active");
    tabMealsBtn.classList.remove("active");
    adminSettingsSection.style.display = "flex";
    adminMealsSection.style.display = "none";
    populateAdminSettingsForm();
  } else {
    tabSettingsBtn.classList.remove("active");
    tabMealsBtn.classList.add("active");
    adminSettingsSection.style.display = "none";
    adminMealsSection.style.display = "flex";
    clearMealForm();
    adminSearchMealInput.value = "";
    adminMealSearchQuery = "";
    renderAdminMealsList();
  }
}

function populateAdminSettingsForm() {
  adminPhoneInput.value = whatsappNumber;
  adminDeliveryFeeInput.value = deliveryFee;
  adminNewPinInput.value = "";
}

function saveGeneralSettings() {
  const phone = adminPhoneInput.value.trim();
  const fee = adminDeliveryFeeInput.value.trim();
  const newPin = adminNewPinInput.value.trim();

  if (!phone) {
    alert("الرجاء إدخال رقم الواتساب");
    return;
  }
  if (!fee) {
    alert("الرجاء إدخال سعر التوصيل");
    return;
  }

  whatsappNumber = phone;
  deliveryFee = Number(fee);
  if (newPin) {
    adminPin = newPin;
  }

  saveSettingsToStorage();
  updateFooterDisplay();
  recalculateTotals();
  showToast("تم حفظ الإعدادات بنجاح!", "⚙️");
  
  if (newPin) {
    alert(`تم تغيير الرمز السري بنجاح!\nالرمز الجديد هو: ${adminPin}`);
  }
  adminDashboardModal.classList.remove("active");
}

// --- Meals Management Forms ---

function clearMealForm() {
  adminMealIdInput.value = "";
  adminMealNameInput.value = "";
  adminMealPriceInput.value = "";
  adminMealCategoryInput.value = "burgers-meals";
  adminMealSubcategoryInput.value = "";
  adminMealDescInput.value = "";
  
  mealFormTitle.innerText = "إضافة وجبة جديدة:";
  saveMealBtn.innerText = "إضافة للمنيو";
  clearMealFormBtn.style.display = "none";
}

function populateMealForm(meal) {
  adminMealIdInput.value = meal.id;
  adminMealNameInput.value = meal.name;
  adminMealPriceInput.value = meal.price;
  adminMealCategoryInput.value = meal.category;
  adminMealSubcategoryInput.value = meal.subcategory || "";
  adminMealDescInput.value = meal.desc;

  mealFormTitle.innerText = `تعديل الوجبة: ${meal.name}`;
  saveMealBtn.innerText = "حفظ التعديلات";
  clearMealFormBtn.style.display = "inline-block";

  // Scroll form into view
  adminMealsSection.scrollTop = 0;
}

function saveMealData() {
  const id = adminMealIdInput.value.trim();
  const name = adminMealNameInput.value.trim();
  const price = adminMealPriceInput.value.trim();
  const category = adminMealCategoryInput.value;
  const subcategory = adminMealSubcategoryInput.value.trim();
  const desc = adminMealDescInput.value.trim();

  if (!name || !price) {
    alert("الرجاء إدخال اسم الوجبة وسعرها");
    return;
  }

  const priceNum = Number(price);

  if (id) {
    // Edit existing meal
    const index = menuItems.findIndex(i => i.id === id);
    if (index !== -1) {
      menuItems[index].name = name;
      menuItems[index].price = priceNum;
      menuItems[index].category = category;
      menuItems[index].subcategory = subcategory;
      menuItems[index].desc = desc;
      showToast("تم تعديل الوجبة بنجاح", "📝");
    }
  } else {
    // Add new meal
    const newMeal = {
      id: "custom_" + Date.now(),
      category: category,
      subcategory: subcategory,
      name: name,
      desc: desc,
      price: priceNum
    };
    menuItems.push(newMeal);
    showToast("تم إضافة الوجبة للمنيو", "🍔");
  }

  // Persist menu items array
  localStorage.setItem("friends_menu_items", JSON.stringify(menuItems));

  // Update lists and views
  renderMenu();
  clearMealForm();
  renderAdminMealsList();
}

function deleteMeal(id) {
  const mealToDelete = menuItems.find(i => i.id === id);
  if (!mealToDelete) return;

  const confirmDelete = confirm(`هل أنت متأكد من حذف الوجبة "${mealToDelete.name}" نهائياً من المنيو؟`);
  if (!confirmDelete) return;

  // Remove item
  menuItems = menuItems.filter(i => i.id !== id);
  
  // Persist to local storage
  localStorage.setItem("friends_menu_items", JSON.stringify(menuItems));

  // If deleted item is in cart, remove it
  if (cart[mealToDelete.name]) {
    delete cart[mealToDelete.name];
    updateCartBar();
  }

  showToast("تم حذف الوجبة بنجاح", "🗑️");
  renderMenu();
  renderAdminMealsList();
}

function adminActiveMealSearch(val) {
  adminMealSearchQuery = val.trim().toLowerCase();
  renderAdminMealsList();
}

function renderAdminMealsList() {
  adminMealsScrollList.innerHTML = "";

  const filtered = menuItems.filter(item => {
    return adminMealSearchQuery === "" || 
      item.name.toLowerCase().includes(adminMealSearchQuery) ||
      (item.subcategory && item.subcategory.toLowerCase().includes(adminMealSearchQuery)) ||
      item.category.toLowerCase().includes(adminMealSearchQuery);
  });

  if (filtered.length === 0) {
    adminMealsScrollList.innerHTML = `
      <div style="text-align: center; color: var(--cream-dim); padding: 20px 0; font-size:12px;">
        لا توجد وجبات تطابق البحث.
      </div>
    `;
    return;
  }

  filtered.forEach(meal => {
    const row = document.createElement("div");
    row.className = "admin-meal-row";

    // Category display name
    const catLabels = {
      "burgers-meals": "بركر ووجبات",
      "sandwiches-dishes": "ساندويشات وأطباق",
      "shawarma-rizo": "شاورما وريزو",
      "pizza": "بيتزا وصاج",
      "appetizers-salads": "مقبلات",
      "mojitos-smoothies": "مشروبات",
      "waffles-crepes-cakes": "حلويات"
    };
    const catLabel = catLabels[meal.category] || meal.category;
    const subcatText = meal.subcategory ? ` / ${meal.subcategory}` : "";

    row.innerHTML = `
      <div class="admin-meal-row-info">
        <div class="admin-meal-row-name">${meal.name}</div>
        <div class="admin-meal-row-details">${formatPrice(meal.price)} د.ع | ${catLabel}${subcatText}</div>
      </div>
      <div class="admin-meal-row-actions">
        <button class="admin-btn-action edit" data-id="${meal.id}">تعديل</button>
        <button class="admin-btn-action delete" data-id="${meal.id}">حذف</button>
      </div>
    `;

    // Hook up triggers manually inside container list
    row.querySelector(".edit").addEventListener("click", () => populateMealForm(meal));
    row.querySelector(".delete").addEventListener("click", () => deleteMeal(meal.id));

    adminMealsScrollList.appendChild(row);
  });
}

// --- Toast Display Helper ---
function showToast(text, icon = "🛒") {
  toastText.innerText = text;
  toastIcon.innerText = icon;
  
  toast.classList.add("show");
  
  // Hide after 3 seconds
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}
