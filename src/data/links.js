// נתוני דמה (mock data) - הקישורים כאן כתובים ישירות בקוד לצורך פיתוח בלבד.
// באפליקציה אמיתית, getLinks() תביא את הקישורים מהשרת, והשרת יקרא אותם ממסד נתונים.
// שאר הקוד קורא קישורים רק דרך getLinks(), כך שאפשר להחליף את המימוש בלי לגעת בשאר הקבצים.

export const mockLinks = [
  {
    title: "MDN Web Docs",
    url: "https://developer.mozilla.org/he/",
    category: "לימוד",
    description: "התיעוד המקיף ביותר ל-HTML, ל-CSS ול-JavaScript.",
  },
  {
    title: "JavaScript.info",
    url: "https://javascript.info/",
    category: "לימוד",
    description: "מדריך JavaScript מודרני, מהבסיס ועד נושאים מתקדמים.",
  },
  {
    title: "web.dev",
    url: "https://web.dev/learn",
    category: "לימוד",
    description: "קורסים חינמיים על עיצוב רספונסיבי, נגישות וביצועים.",
  },
  {
    title: "Visual Studio Code",
    url: "https://code.visualstudio.com/",
    category: "כלים",
    description: "עורך הקוד שאני עובד איתו כל יום.",
  },
  {
    title: "Can I use",
    url: "https://caniuse.com/",
    category: "כלים",
    description: "בדיקה אילו יכולות של הדפדפן נתמכות ובאילו גרסאות.",
  },
  {
    title: "Squoosh",
    url: "https://squoosh.app/",
    category: "כלים",
    description: "דחיסת תמונות ישירות בדפדפן, בלי להעלות אותן לשום מקום.",
  },
  {
    title: "Stack Overflow",
    url: "https://stackoverflow.com/",
    category: "קהילה",
    description: "שאלות ותשובות של מפתחים מכל העולם.",
  },
  {
    title: "GitHub Discussions",
    url: "https://github.com/community/community/discussions",
    category: "קהילה",
    description: "דיונים של קהילת GitHub על כלים, פרויקטים ורעיונות.",
  },
  {
    title: "dev.to",
    url: "https://dev.to/",
    category: "קהילה",
    description: "פוסטים ומאמרים שכותבים מפתחים על מה שהם לומדים.",
  },
  {
    title: "הבלוג שלי",
    url: "https://example.com/blog",
    category: "אישי",
    description: "מחשבות, סיכומים ודברים שלמדתי לאורך הדרך.",
  },
  {
    title: "הפרופיל שלי ב-GitHub",
    url: "https://github.com/example-user",
    category: "אישי",
    description: "הפרויקטים והקוד הפתוח שלי.",
  },
  {
    title: "רשימת קריאה",
    url: "https://example.com/reading-list/2026/books-and-articles-i-want-to-read-this-year",
    category: "אישי",
    description: "ספרים ומאמרים שאני רוצה לקרוא השנה.",
  },
];

export async function getLinks() {
  return mockLinks;
}
