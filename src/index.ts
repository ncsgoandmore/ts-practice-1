import { createBook, markAsRead, getBookInfo, countReadBooks } from "./library";

// Часть 2. Явные аннотации для пяти базовых типов.
const studentName: string = "Анна";
const studentAge: number = 20;
const isEnrolled: boolean = true;
const middleName: null = null;
const hobby: undefined = undefined;

// Вывод типов: компилятор сам определяет string, number и boolean.
const city = "Москва";
const population = 12_000_000;
const isCapital = true;

// Часть 3. Типизированные функции с обязательными, необязательными и дефолтными параметрами.
function formatPrice(value: number): string {
  return value.toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " ₽";
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function logMessage(message: string): void {
  console.log(message);
}

function repeat(text: string, times: number = 2): string {
  return text.repeat(times);
}

function describeUser(name: string, age?: number): string {
  return age === undefined ? name : `${name}, возраст: ${age}`;
}

// Часть 4. Мини-проект «Библиотека».
const books = [
  createBook("1984", "Джордж Оруэлл", 1949),
  createBook("Мастер и Маргарита", "Михаил Булгаков", 1967),
  createBook("Преступление и наказание", "Фёдор Достоевский", 1866),
];

if (books[0] && books[2]) {
  books[0] = markAsRead(books[0]);
  books[2] = markAsRead(books[2]);
}

for (const book of books) {
  console.log(getBookInfo(book));
}
console.log(`Прочитано книг: ${countReadBooks(books)}`);

// Небольшая демонстрация остальных возможностей. Эти строки не меняют результат библиотеки.
console.log(`Студент: ${studentName}, возраст: ${studentAge}, зачислена: ${isEnrolled}`);
console.log(`Город: ${city}, население: ${population}, столица: ${isCapital}`);
console.log(`Необязательные значения: ${String(middleName)}, ${String(hobby)}`);
console.log(formatPrice(1234.5));
console.log(clamp(15, 0, 10));
logMessage("Привет");
console.log(repeat("abc"));
console.log(describeUser("Иван"));
console.log(describeUser("Иван", 25));

// Примеры исправлений из части 5 находятся в docs/compiler-errors.md.
type FixedName = string | null;
const userName: FixedName = null;
console.log(`Проверка strictNullChecks: ${String(userName)}`);
