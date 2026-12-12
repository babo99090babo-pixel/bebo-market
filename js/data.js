// ============================================
// ببو ماركت - بيانات المتاجر والمنتجات
// ============================================

const STORE_DATA = [
    // === المطاعم ===
    {
        id: 1,
        name: "مطعم الشعبي",
        category: "restaurants",
        icon: "🍔",
        description: "فول، فلافل، سندوتشات، وجبات شعبية",
        rating: 4.8,
        deliveryTime: "20-30 دقيقة",
        isOpen: true,
        products: [
            { id: 101, name: "فول مدمس", price: 500, emoji: "🫘" },
            { id: 102, name: "فلافل (5 حبات)", price: 400, emoji: "🧆" },
            { id: 103, name: "سندوتش فول", price: 600, emoji: "🌯" },
            { id: 104, name: "سندوتش فلافل", price: 700, emoji: "🌯" },
            { id: 105, name: "فول بالزيت والجبنة", price: 800, emoji: "🫘" },
            { id: 106, name: "شاي", price: 200, emoji: "🍵" },
        ]
    },
    {
        id: 2,
        name: "مطعم النيل",
        category: "restaurants",
        icon: "🍽️",
        description: "وجبات رئيسية، أرز، لحوم مشوية",
        rating: 4.5,
        deliveryTime: "30-45 دقيقة",
        isOpen: true,
        products: [
            { id: 201, name: "وجبة أرز باللحم", price: 3000, emoji: "🍛" },
            { id: 202, name: "دجاج مشوي", price: 3500, emoji: "🍗" },
            { id: 203, name: "كباب مشوي", price: 4000, emoji: "🥩" },
            { id: 204, name: "سلطة خضراء", price: 800, emoji: "🥗" },
            { id: 205, name: "عصير ليمون", price: 500, emoji: "🍋" },
            { id: 206, name: "شوربة عدس", price: 1000, emoji: "🍲" },
        ]
    },
    {
        id: 3,
        name: "بيتزا دنقلا",
        category: "restaurants",
        icon: "🍕",
        description: "بيتزا، شاورما، وجبات سريعة",
        rating: 4.3,
        deliveryTime: "25-35 دقيقة",
        isOpen: true,
        products: [
            { id: 301, name: "بيتزا مارغريتا (صغيرة)", price: 2500, emoji: "🍕" },
            { id: 302, name: "بيتزا مارغريتا (كبيرة)", price: 4000, emoji: "🍕" },
            { id: 303, name: "شاورما لحم", price: 1500, emoji: "🌯" },
            { id: 304, name: "شاورما دجاج", price: 1200, emoji: "🌯" },
            { id: 305, name: "بطاطس مقلية", price: 800, emoji: "🍟" },
            { id: 306, name: "مشروب غازي", price: 400, emoji: "🥤" },
        ]
    },

    // === البقالات ===
    {
        id: 4,
        name: "بقالة النيل",
        category: "grocery",
        icon: "🏪",
        description: "مواد غذائية، مشروبات، حلويات، منظفات",
        rating: 4.6,
        deliveryTime: "15-25 دقيقة",
        isOpen: true,
        products: [
            { id: 401, name: "سكر (1 كيلو)", price: 1200, emoji: "🍬" },
            { id: 402, name: "زيت طبخ (1 لتر)", price: 2500, emoji: "🫒" },
            { id: 403, name: "أرز (1 كيلو)", price: 1500, emoji: "🍚" },
            { id: 404, name: "شاي (250 جرام)", price: 1000, emoji: "🍵" },
            { id: 405, name: "حليب بودرة", price: 2000, emoji: "🥛" },
            { id: 406, name: "بيض (كرتونة)", price: 1800, emoji: "🥚" },
            { id: 407, name: "دقيق (1 كيلو)", price: 800, emoji: "🌾" },
            { id: 408, name: "مكرونة", price: 600, emoji: "🍝" },
        ]
    },
    {
        id: 5,
        name: "بقالة السلام",
        category: "grocery",
        icon: "🛒",
        description: "جملة وقطاعي، أسعار مناسبة",
        rating: 4.4,
        deliveryTime: "20-30 دقيقة",
        isOpen: true,
        products: [
            { id: 501, name: "صابون غسيل", price: 500, emoji: "🧼" },
            { id: 502, name: "معجون أسنان", price: 800, emoji: "🪥" },
            { id: 503, name: "شامبو", price: 1200, emoji: "🧴" },
            { id: 504, name: "مناديل", price: 400, emoji: "🧻" },
            { id: 505, name: "بسكويت", price: 300, emoji: "🍪" },
            { id: 506, name: "عصير (1 لتر)", price: 1000, emoji: "🧃" },
        ]
    },

    // === الصيدليات ===
    {
        id: 6,
        name: "صيدلية الشفاء",
        category: "pharmacy",
        icon: "💊",
        description: "أدوية، مستلزمات طبية، فيتامينات",
        rating: 4.9,
        deliveryTime: "15-20 دقيقة",
        isOpen: true,
        products: [
            { id: 601, name: "بنادول (شريط)", price: 500, emoji: "💊" },
            { id: 602, name: "فيتامين سي", price: 1500, emoji: "💊" },
            { id: 603, name: "كمامات (10 حبات)", price: 800, emoji: "😷" },
            { id: 604, name: "ديتول معقم", price: 1200, emoji: "🧴" },
            { id: 605, name: "لاصق طبي", price: 300, emoji: "🩹" },
            { id: 606, name: "ميزان حرارة", price: 2000, emoji: "🌡️" },
        ]
    },
    {
        id: 7,
        name: "صيدلية الأمل",
        category: "pharmacy",
        icon: "🏥",
        description: "صيدلية 24 ساعة، توصيل سريع",
        rating: 4.7,
        deliveryTime: "10-20 دقيقة",
        isOpen: true,
        products: [
            { id: 701, name: "أسبرين", price: 400, emoji: "💊" },
            { id: 702, name: "شراب سعال", price: 1800, emoji: "🍯" },
            { id: 703, name: "مرهم حروق", price: 1200, emoji: "🧴" },
            { id: 704, name: "قطرة عيون", price: 1500, emoji: "👁️" },
            { id: 705, name: "حفاضات أطفال (10)", price: 3000, emoji: "👶" },
            { id: 706, name: "حليب أطفال", price: 4000, emoji: "🍼" },
        ]
    },

    // === الملاحم ===
    {
        id: 8,
        name: "ملحمة دنقلا",
        category: "butcher",
        icon: "🥩",
        description: "لحوم طازجة، دجاج، أسماك",
        rating: 4.5,
        deliveryTime: "20-30 دقيقة",
        isOpen: true,
        products: [
            { id: 801, name: "لحم بقري (1 كيلو)", price: 5000, emoji: "🥩" },
            { id: 802, name: "لحم ضأن (1 كيلو)", price: 6000, emoji: "🐑" },
            { id: 803, name: "دجاج كامل", price: 4000, emoji: "🐔" },
            { id: 804, name: "كبدة (1 كيلو)", price: 3500, emoji: "🥩" },
            { id: 805, name: "لحم مفروم (1 كيلو)", price: 4500, emoji: "🥩" },
        ]
    },

    // === خضار وفواكه ===
    {
        id: 9,
        name: "خضار أبو نور",
        category: "vegetables",
        icon: "🥬",
        description: "خضروات وفواكه طازجة يومياً",
        rating: 4.4,
        deliveryTime: "15-25 دقيقة",
        isOpen: true,
        products: [
            { id: 901, name: "طماطم (1 كيلو)", price: 500, emoji: "🍅" },
            { id: 902, name: "بصل (1 كيلو)", price: 400, emoji: "🧅" },
            { id: 903, name: "بطاطس (1 كيلو)", price: 600, emoji: "🥔" },
            { id: 904, name: "خيار (1 كيلو)", price: 500, emoji: "🥒" },
            { id: 905, name: "موز (1 كيلو)", price: 800, emoji: "🍌" },
            { id: 906, name: "برتقال (1 كيلو)", price: 700, emoji: "🍊" },
            { id: 907, name: "ليمون (1 كيلو)", price: 600, emoji: "🍋" },
        ]
    },

    // === أخرى ===
    {
        id: 10,
        name: "محل النور للكهربائيات",
        category: "other",
        icon: "💡",
        description: "كهربائيات، بطاريات، شواحن، طاقة شمسية",
        rating: 4.3,
        deliveryTime: "25-40 دقيقة",
        isOpen: true,
        products: [
            { id: 1001, name: "لمبة LED", price: 1500, emoji: "💡" },
            { id: 1002, name: "شاحن موبايل", price: 2000, emoji: "🔌" },
            { id: 1003, name: "بطارية AA (4 حبات)", price: 800, emoji: "🔋" },
            { id: 1004, name: "كشاف يدوي", price: 2500, emoji: "🔦" },
            { id: 1005, name: "لمبة طاقة شمسية", price: 5000, emoji: "☀️" },
            { id: 1006, name: "مروحة صغيرة USB", price: 3000, emoji: "🌀" },
        ]
    },
];

// WhatsApp number (change this to your actual number)
const WHATSAPP_NUMBER = "249XXXXXXXXX";

// Delivery fee
const DELIVERY_FEE = 500;

// Currency
const CURRENCY = "جنيه";
