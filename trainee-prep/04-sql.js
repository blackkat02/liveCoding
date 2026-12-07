// ═══════════════════════════════════════════════════════════
// 📦 04 — БАЗИ ДАНИХ І SQL (справжній SQLite, вбудований у Node)
// ❓ JOIN-и, GROUP BY / HAVING, підзапити, віконні функції, NULL
// ❓ ➕ Індекси, транзакції, ACID, нормалізація
// Запуск: node 04-sql.js       (прапорець --experimental-sqlite файл підставить сам)
// ═══════════════════════════════════════════════════════════
const { test, run, todo } = require('./_lib/tester');
const { makeDb, rows } = require('./_lib/sql');

// ┌───────────────────────────── 📖 ТЕОРІЯ ─────────────────────────────
// │ ── Порядок ВИКОНАННЯ запиту (не той, в якому пишеш!) ──
// │   FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT
// │   Тому в WHERE не можна використати аліас з SELECT і агрегати (COUNT, SUM...),
// │   а в HAVING і ORDER BY можна.
// │   WHERE фільтрує РЯДКИ до групування, HAVING фільтрує ГРУПИ після.
// │
// │ ── JOIN ──
// │   INNER JOIN — тільки пари, що збіглися.
// │   LEFT JOIN  — усі рядки зліва; де пари нема, праві колонки = NULL.
// │                «Знайти тих, у кого НЕМАЄ ...» = LEFT JOIN + WHERE право.id IS NULL
// │   CROSS JOIN — кожен з кожним (n × m рядків).
// │   Якщо праворуч кілька збігів, рядок зліва ДУБЛЮЄТЬСЯ (і COUNT/SUM роздуваються!).
// │
// │ ── NULL — це «невідомо», а не нуль ──
// │   NULL = NULL → NULL (не true!). Перевіряють IS NULL / IS NOT NULL.
// │   WHERE v <> 3 НЕ поверне рядки, де v IS NULL.
// │   COUNT(*) рахує рядки, COUNT(колонка) пропускає NULL. SUM/AVG теж ігнорують NULL.
// │   COALESCE(x, 0) — перше не-NULL значення.
// │
// │ ── Віконні функції ──
// │   ROW_NUMBER() OVER (PARTITION BY група ORDER BY ...) — номер у групі, рядки НЕ зливаються.
// │   Класика: «найбільше в кожній групі» = ROW_NUMBER у підзапиті + WHERE rn = 1.
// │
// │ ── Індекс ──
// │   B-дерево по колонці: пошук O(log n) замість повного сканування O(n).
// │   Ціна: місце на диску й повільніші INSERT/UPDATE. Складений індекс (a, b) працює для
// │   WHERE a = ... і для WHERE a = ... AND b = ..., але НЕ для WHERE b = ...
// │   EXPLAIN (EXPLAIN QUERY PLAN у SQLite) показує, чи використано індекс.
// │
// │ ── Транзакції й ACID ──
// │   BEGIN; ... COMMIT; (або ROLLBACK). Списати з одного рахунку й зарахувати на інший —
// │   або обидва, або жодного.
// │   A — атомарність (все або нічого), C — узгодженість (обмеження не порушені),
// │   I — ізольованість (паралельні транзакції не бачать «половинок» одна одної),
// │   D — надійність (після COMMIT дані переживуть збій).
// │   Рівні ізоляції: READ UNCOMMITTED → READ COMMITTED → REPEATABLE READ → SERIALIZABLE.
// │   Аномалії: dirty read, non-repeatable read, phantom read.
// │
// │ ── Нормалізація ──
// │   1НФ — атомарні значення (ніяких «тел1, тел2» в одній клітинці).
// │   2НФ — кожна колонка залежить від УСЬОГО ключа. 3НФ — немає залежностей неключ → неключ.
// │   Зв'язки: PRIMARY KEY, FOREIGN KEY, один-до-багатьох, багато-до-багатьох (через таблицю-зв'язку).
// │
// │ 🗣 SQL vs NoSQL: реляційні (PostgreSQL, MySQL) — схема, JOIN-и, транзакції.
// │    NoSQL (MongoDB, Redis, Cassandra) — гнучка схема, горизонтальне масштабування.
// │    Білінг і гроші — майже завжди реляційна БД із транзакціями.
// └──────────────────────────────────────────────────────────────────────

// ┌───────────────────────────── 🗄 БАЗА: мінібілінг оператора ─────────────────────
// │ customers (id, name, city)
// │ accounts  (id, customer_id → customers.id, phone, balance, status: 'active' | 'blocked')
// │ tariffs   (prefix, destination, price_per_min)        — тариф за префіксом номера
// │ calls     (id, account_id → accounts.id, callee, started_at 'YYYY-MM-DD HH:MM:SS', duration_sec)
// │           duration_sec = 0 — дзвінок без відповіді
// │ Повні дані дивись у змінній SCHEMA внизу файлу.
// │ Тест виконує твій SQL на свіжій копії бази й порівнює рядки (НАЗВИ колонок і ПОРЯДОК важливі).
// └──────────────────────────────────────────────────────────────────────

// 1. КВІЗ «передбач» — масив з 10 чисел (NULL пиши як null). Таблиця t(v) має 4 рядки: 1, NULL, 3, 3
//   [0] SELECT COUNT(*) FROM t
//   [1] SELECT COUNT(v) FROM t
//   [2] SELECT COUNT(DISTINCT v) FROM t
//   [3] SELECT SUM(v) FROM t
//   [4] SELECT COUNT(*) FROM t WHERE v = NULL
//   [5] SELECT COUNT(*) FROM t WHERE v IS NULL
//   [6] SELECT COUNT(*) FROM t WHERE v <> 3
//   [7] SELECT NULL + 1
//   Ще дві таблиці: a(x) = 1, 2, 3   і   b(x) = 2, 2, 4
//   [8] SELECT COUNT(*) FROM a CROSS JOIN b
//   [9] SELECT COUNT(*) FROM a LEFT JOIN b ON a.x = b.x
function quizSql() {
  return todo();
}

// 2. debtors() — АКТИВНІ рахунки з від'ємним балансом
//   Колонки: phone, balance. Від найбільшого боргу (найменший balance) до найменшого
// 💡 WHERE ... AND ..., ORDER BY
function debtors() {
  return todo();
}

// 3. customersPerCity() — скільки клієнтів у кожному місті
//   Колонки: city, customers. Сортування: customers за спаданням, потім city за алфавітом
// 💡 GROUP BY, COUNT(*) AS ...
function customersPerCity() {
  return todo();
}

// 4. longCalls() — дзвінки від 10 хвилин (≥ 600 с) з іменем клієнта
//   Колонки: name, callee, duration_sec. Від найдовшого
// 💡 calls JOIN accounts JOIN customers
function longCalls() {
  return todo();
}

// 5. accountTotals() — по кожному рахунку тільки ПРИЙНЯТІ дзвінки (duration_sec > 0)
//   Колонки: phone, calls (кількість), total_sec (сума секунд). Від найбільшого total_sec
//   Рахунки без прийнятих дзвінків не показувати
// 💡 JOIN + WHERE + GROUP BY
function accountTotals() {
  return todo();
}

// 6. busyAccounts() — рахунки, з яких було 3 і більше дзвінків (усіх, і без відповіді теж)
//   Колонки: account_id, calls. Сортування за account_id
// 💡 HAVING
function busyAccounts() {
  return todo();
}

// 7. silentAccounts() — рахунки, з яких НЕ було жодного дзвінка
//   Колонки: phone. Сортування за phone
// 💡 LEFT JOIN + IS NULL  (🎯 Бонус: те саме через NOT EXISTS)
function silentAccounts() {
  return todo();
}

// 8. aboveAverage() — дзвінки, довші за СЕРЕДНЮ тривалість усіх дзвінків
//   Колонки: id, duration_sec. Сортування за id
// 💡 підзапит у WHERE: (SELECT AVG(...) FROM ...)
function aboveAverage() {
  return todo();
}

// 9. callsPerDay() — кількість дзвінків по днях
//   Колонки: day ('YYYY-MM-DD'), calls. Сортування за day
// 💡 date(started_at)
function callsPerDay() {
  return todo();
}

// 10. callCategories() — розбивка дзвінків за тривалістю
//   'missed' = 0 с,  'short' < 60 с,  'normal' < 600 с,  'long' ≥ 600 с
//   Колонки: category, calls. Сортування за category (за алфавітом)
// 💡 CASE WHEN ... THEN ... END AS category, потім GROUP BY category
function callCategories() {
  return todo();
}

// 11. longestCallPerCustomer() — найдовший дзвінок кожного клієнта (з усіх його рахунків)
//   Колонки: name, callee, duration_sec. Сортування за name. Клієнтів без дзвінків не показувати
// 💡 ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ... DESC) у підзапиті, зовні WHERE rn = 1
function longestCallPerCustomer() {
  return todo();
}

// 12. callDestinations() — 📞 для кожного дзвінка напрямок за НАЙДОВШИМ префіксом з tariffs
//   '380501234567' підходить і під '380', і під '38050' → беремо '38050' (Ukraine Mobile Vodafone)
//   Колонки: id, destination. Сортування за id. Кожен дзвінок має хоча б один збіг
// 💡 callee LIKE prefix || '%'; найдовший: ROW_NUMBER по length(prefix) DESC, або корельований підзапит
function callDestinations() {
  return todo();
}

// 13. blockDebtors() — UPDATE: заблокувати (status = 'blocked') рахунки з балансом менше -10
//   Тест виконає твій UPDATE і подивиться, які рахунки стали заблоковані
// 💡 UPDATE ... SET ... WHERE ...
function blockDebtors() {
  return todo();
}

// ─────────────── ТЕСТИ (не чіпай) ───────────────
const SCHEMA = `
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT NOT NULL);
CREATE TABLE accounts (
  id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL REFERENCES customers(id),
  phone TEXT NOT NULL UNIQUE, balance REAL NOT NULL, status TEXT NOT NULL
);
CREATE TABLE tariffs (prefix TEXT PRIMARY KEY, destination TEXT NOT NULL, price_per_min REAL NOT NULL);
CREATE TABLE calls (
  id INTEGER PRIMARY KEY, account_id INTEGER NOT NULL REFERENCES accounts(id),
  callee TEXT NOT NULL, started_at TEXT NOT NULL, duration_sec INTEGER NOT NULL
);
INSERT INTO customers VALUES
  (1, 'Olena', 'Kyiv'), (2, 'Taras', 'Lviv'), (3, 'Iryna', 'Kyiv'),
  (4, 'Andrii', 'Odesa'), (5, 'Maria', 'Lviv'), (6, 'Oksana', 'Dnipro');
INSERT INTO accounts VALUES
  (101, 1, '+380441111111', 120.5, 'active'),
  (102, 1, '+380442222222', -15, 'active'),
  (103, 2, '+380322333333', 0, 'blocked'),
  (104, 3, '+380443444444', -40.25, 'active'),
  (105, 4, '+380482555555', 300, 'active'),
  (106, 5, '+380322666666', -5, 'blocked'),
  (107, 6, '+380562777777', -3, 'active');
INSERT INTO tariffs VALUES
  ('380', 'Ukraine', 0.5), ('38050', 'Ukraine Mobile Vodafone', 0.8), ('38067', 'Ukraine Mobile Kyivstar', 0.75),
  ('48', 'Poland', 1.2), ('1', 'USA', 0.9), ('44', 'UK', 1.1);
INSERT INTO calls VALUES
  (1, 101, '380501234567', '2026-11-01 09:15:00', 125),
  (2, 101, '48221234567', '2026-11-01 18:40:00', 600),
  (3, 101, '380672223344', '2026-11-02 10:00:00', 30),
  (4, 102, '12125550100', '2026-11-02 12:30:00', 1800),
  (5, 104, '380441234567', '2026-11-02 13:00:00', 0),
  (6, 104, '380501112233', '2026-11-03 08:05:00', 95),
  (7, 105, '442071234567', '2026-11-03 20:00:00', 240),
  (8, 105, '380671112233', '2026-11-03 21:10:00', 61),
  (9, 105, '380501234567', '2026-11-03 22:00:00', 59),
  (10, 105, '48601234567', '2026-11-04 07:45:00', 3600),
  (11, 101, '380441234567', '2026-11-04 11:11:00', 45),
  (12, 103, '380322000000', '2026-10-30 23:59:00', 20);
`;
const QUIZ_DB = `
CREATE TABLE t (v INTEGER); INSERT INTO t VALUES (1), (NULL), (3), (3);
CREATE TABLE a (x INTEGER); INSERT INTO a VALUES (1), (2), (3);
CREATE TABLE b (x INTEGER); INSERT INTO b VALUES (2), (2), (4);
`;
const QUIZ = [
  'SELECT COUNT(*) FROM t', 'SELECT COUNT(v) FROM t', 'SELECT COUNT(DISTINCT v) FROM t', 'SELECT SUM(v) FROM t',
  'SELECT COUNT(*) FROM t WHERE v = NULL', 'SELECT COUNT(*) FROM t WHERE v IS NULL', 'SELECT COUNT(*) FROM t WHERE v <> 3',
  'SELECT NULL + 1', 'SELECT COUNT(*) FROM a CROSS JOIN b', 'SELECT COUNT(*) FROM a LEFT JOIN b ON a.x = b.x',
];
const scalar = (db, sql) => Object.values(db.prepare(sql).get())[0];
/** Виконати SQL учня на свіжій базі */
const q = (fn) => rows(makeDb(SCHEMA), fn());

test('quizSql', QUIZ.map((sql, i) => [() => quizSql()[i], scalar(makeDb(QUIZ_DB), sql), `[${i}] ${sql}`]));
test('debtors', [
  [() => q(debtors), [
    { phone: '+380443444444', balance: -40.25 },
    { phone: '+380442222222', balance: -15 },
    { phone: '+380562777777', balance: -3 },
  ], 'заблокований +380322666666 (-5) не потрапляє'],
]);
test('customersPerCity', [
  [() => q(customersPerCity), [
    { city: 'Kyiv', customers: 2 }, { city: 'Lviv', customers: 2 },
    { city: 'Dnipro', customers: 1 }, { city: 'Odesa', customers: 1 },
  ]],
]);
test('longCalls', [
  [() => q(longCalls), [
    { name: 'Andrii', callee: '48601234567', duration_sec: 3600 },
    { name: 'Olena', callee: '12125550100', duration_sec: 1800 },
    { name: 'Olena', callee: '48221234567', duration_sec: 600 },
  ], '600 рівно теж входить'],
]);
test('accountTotals', [
  [() => q(accountTotals), [
    { phone: '+380482555555', calls: 4, total_sec: 3960 },
    { phone: '+380442222222', calls: 1, total_sec: 1800 },
    { phone: '+380441111111', calls: 4, total_sec: 800 },
    { phone: '+380443444444', calls: 1, total_sec: 95 },
    { phone: '+380322333333', calls: 1, total_sec: 20 },
  ], 'дзвінок з 0 с у +380443444444 не рахується'],
]);
test('busyAccounts', [
  [() => q(busyAccounts), [{ account_id: 101, calls: 4 }, { account_id: 105, calls: 4 }]],
]);
test('silentAccounts', [
  [() => q(silentAccounts), [{ phone: '+380322666666' }, { phone: '+380562777777' }]],
]);
test('aboveAverage', [
  [() => q(aboveAverage), [{ id: 2, duration_sec: 600 }, { id: 4, duration_sec: 1800 }, { id: 10, duration_sec: 3600 }], 'середнє = 556.25'],
]);
test('callsPerDay', [
  [() => q(callsPerDay), [
    { day: '2026-10-30', calls: 1 }, { day: '2026-11-01', calls: 2 }, { day: '2026-11-02', calls: 3 },
    { day: '2026-11-03', calls: 4 }, { day: '2026-11-04', calls: 2 },
  ]],
]);
test('callCategories', [
  [() => q(callCategories), [
    { category: 'long', calls: 3 }, { category: 'missed', calls: 1 },
    { category: 'normal', calls: 4 }, { category: 'short', calls: 4 },
  ], '59 с — short, 61 с — normal'],
]);
test('longestCallPerCustomer', [
  [() => q(longestCallPerCustomer), [
    { name: 'Andrii', callee: '48601234567', duration_sec: 3600 },
    { name: 'Iryna', callee: '380501112233', duration_sec: 95 },
    { name: 'Olena', callee: '12125550100', duration_sec: 1800 },
    { name: 'Taras', callee: '380322000000', duration_sec: 20 },
  ], 'Olena має два рахунки'],
]);
test('callDestinations', [
  [() => q(callDestinations), [
    { id: 1, destination: 'Ukraine Mobile Vodafone' }, { id: 2, destination: 'Poland' },
    { id: 3, destination: 'Ukraine Mobile Kyivstar' }, { id: 4, destination: 'USA' },
    { id: 5, destination: 'Ukraine' }, { id: 6, destination: 'Ukraine Mobile Vodafone' },
    { id: 7, destination: 'UK' }, { id: 8, destination: 'Ukraine Mobile Kyivstar' },
    { id: 9, destination: 'Ukraine Mobile Vodafone' }, { id: 10, destination: 'Poland' },
    { id: 11, destination: 'Ukraine' }, { id: 12, destination: 'Ukraine' },
  ]],
]);
test('blockDebtors', [
  [() => {
    const db = makeDb(SCHEMA);
    db.exec(blockDebtors());
    return rows(db, "SELECT id FROM accounts WHERE status = 'blocked' ORDER BY id").map((r) => r.id);
  }, [102, 103, 104, 106], '-5 і -3 не блокуються, вже заблоковані лишаються'],
]);

run('04 — SQL');
