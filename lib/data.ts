export type OrderStatus = "completed" | "processing" | "pending" | "cancelled" | "refunded";
export type ChannelKey = "website" | "app" | "marketplace" | "store";

export interface Order {
  id: string;
  customerAr: string;
  customerEn: string;
  email: string;
  cityAr: string;
  cityEn: string;
  date: string;
  items: number;
  total: number;
  status: OrderStatus;
  channel: ChannelKey;
}

const NAMES = [
  { ar: "أحمد محمود", en: "Ahmed Mahmoud" },
  { ar: "سارة عبد الله", en: "Sara Abdullah" },
  { ar: "محمد الشريف", en: "Mohamed El-Sherif" },
  { ar: "نور الهدى سامي", en: "Nour Elhoda Samy" },
  { ar: "يوسف خالد", en: "Youssef Khaled" },
  { ar: "مريم حسن", en: "Mariam Hassan" },
  { ar: "عمر فاروق", en: "Omar Farouk" },
  { ar: "ليلى إبراهيم", en: "Layla Ibrahim" },
  { ar: "كريم مصطفى", en: "Karim Mostafa" },
  { ar: "هدى سامي", en: "Hoda Samy" },
  { ar: "طارق عادل", en: "Tarek Adel" },
  { ar: "دينا يوسف", en: "Dina Youssef" },
  { ar: "مصطفى كامل", en: "Mostafa Kamel" },
  { ar: "رنا أشرف", en: "Rana Ashraf" },
  { ar: "خالد منصور", en: "Khaled Mansour" },
  { ar: "أمنية رضا", en: "Omnia Reda" },
  { ar: "سامح جاد", en: "Sameh Gad" },
  { ar: "فاطمة الزهراء", en: "Fatma Elzahraa" },
  { ar: "علي حمدي", en: "Ali Hamdy" },
  { ar: "ياسمين فؤاد", en: "Yasmine Fouad" },
  { ar: "محمود عادل", en: "Mahmoud Adel" },
  { ar: "إسراء هشام", en: "Esraa Hesham" },
  { ar: "زياد نبيل", en: "Ziad Nabil" },
  { ar: "ملك أيمن", en: "Malak Ayman" },
];

const CITIES = [
  { ar: "القاهرة", en: "Cairo" },
  { ar: "الجيزة", en: "Giza" },
  { ar: "الإسكندرية", en: "Alexandria" },
  { ar: "طنطا", en: "Tanta" },
  { ar: "المنصورة", en: "Mansoura" },
  { ar: "أسيوط", en: "Assiut" },
  { ar: "بورسعيد", en: "Port Said" },
  { ar: "الأقصر", en: "Luxor" },
];

const STATUSES: OrderStatus[] = [
  "completed",
  "completed",
  "processing",
  "pending",
  "completed",
  "cancelled",
  "refunded",
  "processing",
];

const CHANNELS: ChannelKey[] = ["website", "app", "marketplace", "store"];

const DOMAINS = ["gmail.com", "outlook.com", "yahoo.com", "icloud.com"];

/** 48 deterministic mock orders — no randomness, so SSR and client always agree. */
export const orders: Order[] = Array.from({ length: 48 }, (_, i) => {
  const name = NAMES[i % NAMES.length];
  const city = CITIES[(i * 3) % CITIES.length];
  const date = new Date(Date.UTC(2026, 11, 12 - i));
  const handle = name.en.toLowerCase().replace(/\s+/g, ".");
  return {
    id: `MR-${4821 - i * 7}`,
    customerAr: name.ar,
    customerEn: name.en,
    email: `${handle}@${DOMAINS[i % DOMAINS.length]}`,
    cityAr: city.ar,
    cityEn: city.en,
    date: date.toISOString().slice(0, 10),
    items: (i % 5) + 1,
    total: 180 + ((i * 173) % 3800),
    status: STATUSES[i % STATUSES.length],
    channel: CHANNELS[i % CHANNELS.length],
  };
});

export interface ActivityItem {
  id: string;
  kind: "order" | "customer" | "payment" | "review" | "alert";
  textAr: string;
  textEn: string;
  metaAr: string;
  metaEn: string;
}

export const activity: ActivityItem[] = [
  {
    id: "a1",
    kind: "order",
    textAr: "طلب جديد بقيمة 2,450 ج.م من أحمد محمود",
    textEn: "New order worth EGP 2,450 from Ahmed Mahmoud",
    metaAr: "منذ 4 دقائق",
    metaEn: "4 minutes ago",
  },
  {
    id: "a2",
    kind: "payment",
    textAr: "تم تأكيد دفعة طلب MR-4791 بنجاح",
    textEn: "Payment confirmed for order MR-4791",
    metaAr: "منذ 22 دقيقة",
    metaEn: "22 minutes ago",
  },
  {
    id: "a3",
    kind: "customer",
    textAr: "انضم عميل جديد: مريم حسن من المنصورة",
    textEn: "New customer joined: Mariam Hassan from Mansoura",
    metaAr: "منذ 48 دقيقة",
    metaEn: "48 minutes ago",
  },
  {
    id: "a4",
    kind: "review",
    textAr: "تقييم 5 نجوم على «السماعات اللاسلكية»",
    textEn: "5-star review on “Wireless earbuds”",
    metaAr: "منذ ساعتين",
    metaEn: "2 hours ago",
  },
  {
    id: "a5",
    kind: "alert",
    textAr: "المخزون منخفض: «حقيبة ظهر جلدية» بقي 4 قطع",
    textEn: "Low stock: “Leather backpack” has 4 left",
    metaAr: "منذ 3 ساعات",
    metaEn: "3 hours ago",
  },
  {
    id: "a6",
    kind: "order",
    textAr: "تم شحن طلب MR-4783 إلى الإسكندرية",
    textEn: "Order MR-4783 shipped to Alexandria",
    metaAr: "منذ 5 ساعات",
    metaEn: "5 hours ago",
  },
];

export const monthlyPerformance = [
  { month: 0, revenue: 412000, target: 380000 },
  { month: 1, revenue: 368000, target: 400000 },
  { month: 2, revenue: 455000, target: 420000 },
  { month: 3, revenue: 512000, target: 460000 },
  { month: 4, revenue: 478000, target: 500000 },
  { month: 5, revenue: 596000, target: 540000 },
  { month: 6, revenue: 634000, target: 580000 },
  { month: 7, revenue: 712000, target: 640000 },
  { month: 8, revenue: 688000, target: 700000 },
  { month: 9, revenue: 795000, target: 740000 },
  { month: 10, revenue: 862000, target: 800000 },
  { month: 11, revenue: 938000, target: 880000 },
];

export const weeklyOrders = [
  { day: 6, newOrders: 142, completed: 118 },
  { day: 0, newOrders: 168, completed: 141 },
  { day: 1, newOrders: 156, completed: 137 },
  { day: 2, newOrders: 191, completed: 162 },
  { day: 3, newOrders: 174, completed: 158 },
  { day: 4, newOrders: 203, completed: 176 },
  { day: 5, newOrders: 231, completed: 198 },
];

export const channelSplit: { key: ChannelKey; value: number }[] = [
  { key: "website", value: 46 },
  { key: "app", value: 28 },
  { key: "marketplace", value: 16 },
  { key: "store", value: 10 },
];

export const kpis = [
  {
    key: "revenue" as const,
    value: 1284600,
    money: true,
    delta: 12.4,
    spark: [18, 22, 19, 26, 24, 31, 29, 36, 34, 41, 39, 46],
  },
  {
    key: "orders" as const,
    value: 3842,
    money: false,
    delta: 8.1,
    spark: [30, 28, 33, 31, 37, 35, 40, 38, 43, 41, 46, 49],
  },
  {
    key: "customers" as const,
    value: 1209,
    money: false,
    delta: 4.6,
    spark: [12, 15, 14, 18, 17, 16, 21, 20, 23, 22, 25, 27],
  },
  {
    key: "conversion" as const,
    value: 3.8,
    money: false,
    percent: true,
    delta: -0.4,
    spark: [42, 44, 41, 43, 40, 39, 41, 38, 37, 38, 36, 35],
  },
];

export const topProducts = [
  { ar: "سماعات لاسلكية Pro", en: "Wireless earbuds Pro", units: 486, revenue: 342000 },
  { ar: "ساعة ذكية Series 7", en: "Smart watch Series 7", units: 412, revenue: 298000 },
  { ar: "حقيبة ظهر جلدية", en: "Leather backpack", units: 356, revenue: 214000 },
  { ar: "حذاء رياضي خفيف", en: "Lightweight runners", units: 298, revenue: 176000 },
  { ar: "نظارة شمسية كلاسيك", en: "Classic sunglasses", units: 241, revenue: 132000 },
];

export const reportKpis = [
  { key: "sessions" as const, value: 184920, delta: 9.2, spark: [22, 26, 24, 29, 27, 33, 31, 36] },
  { key: "avgOrder" as const, value: 684, money: true, delta: 3.4, spark: [18, 19, 21, 20, 23, 22, 24, 26] },
  { key: "returning" as const, value: 42.6, percent: true, delta: 1.8, spark: [30, 31, 33, 32, 35, 34, 36, 38] },
  { key: "bounce" as const, value: 28.4, percent: true, delta: -2.1, spark: [44, 42, 43, 40, 39, 37, 36, 34] },
];

export const categorySales = [
  { month: 6, electronics: 214000, fashion: 168000, home: 96000 },
  { month: 7, electronics: 246000, fashion: 182000, home: 104000 },
  { month: 8, electronics: 232000, fashion: 196000, home: 112000 },
  { month: 9, electronics: 278000, fashion: 214000, home: 121000 },
  { month: 10, electronics: 304000, fashion: 236000, home: 134000 },
  { month: 11, electronics: 338000, fashion: 258000, home: 148000 },
];

export const trafficSources = [
  { key: "organic" as const, value: 42 },
  { key: "direct" as const, value: 27 },
  { key: "social" as const, value: 19 },
  { key: "paid" as const, value: 12 },
];

export const topCities = [
  { ar: "القاهرة", en: "Cairo", orders: 1284, value: 486000, share: 38 },
  { ar: "الجيزة", en: "Giza", orders: 742, value: 268000, share: 21 },
  { ar: "الإسكندرية", en: "Alexandria", orders: 638, value: 224000, share: 17 },
  { ar: "طنطا", en: "Tanta", orders: 402, value: 148000, share: 12 },
  { ar: "المنصورة", en: "Mansoura", orders: 318, value: 116000, share: 9 },
];

export const settingsUser = {
  nameAr: "سامح محمد",
  nameEn: "Sameh Mohamed",
  email: "sameh@mirsad.app",
  phone: "+20 100 123 4567",
  jobAr: "مدير المتجر",
  jobEn: "Store manager",
  cityAr: "طنطا",
  cityEn: "Tanta",
  countryAr: "مصر",
  countryEn: "Egypt",
  bioAr: "أدير متجرًا إلكترونيًا صغيرًا وأهتم بتجربة الشراء العربية.",
  bioEn: "I run a small online store and care about the Arabic buying experience.",
};
