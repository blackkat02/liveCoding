// ═══════════════════════════════════════════════════════════
// 📦 07 — 📞 ТЕЛЕКОМ І БІЛІНГ: задачі з предметної області PortaOne
// ❓ Як порахувати вартість дзвінка? Як знайти тариф за префіксом номера?
// ❓ ➕ Як обробити CDR-файл? Скільки дзвінків ішло одночасно? Як обмежити частоту запитів?
// Запуск: node 07-telecom.js
// ═══════════════════════════════════════════════════════════
const { test, run, todo } = require('./_lib/tester');

// ┌───────────────────────────── 📖 ТЕОРІЯ ─────────────────────────────
// │ PortaOne робить софт для операторів зв'язку: PortaBilling (білінг) і PortaSwitch (комутація).
// │ Перед співбесідою загляни на їхній сайт: які продукти, хто клієнти, що нового.
// │
// │ Основні поняття:
// │  E.164 — міжнародний формат номера: +, код країни, номер (до 15 цифр). +380441234567
// │  CDR (Call Detail Record) — рядок про дзвінок: хто, кому, початок, тривалість, результат
// │  Тариф (rate) — ціна за хвилину для напрямку. Напрямок визначає НАЙДОВШИЙ префікс номера,
// │    що є в таблиці: для 380501234567 префікс 38050 (мобільний) точніший за 380 (Україна)
// │  Тарифікація «перший інтервал / наступний» — 60/60, 30/6, 1/1:
// │    60/60: будь-який початок хвилини оплачується як повна хвилина (61 с → 120 с)
// │    30/6:  перші 30 с оплачуються завжди, далі шматками по 6 с (31 с → 36 с)
// │    0 с (не відповіли) → 0 до оплати
// │  Плата за з'єднання (connection fee) — береться один раз, якщо дзвінок відбувся
// │  Prepaid — гроші наперед, баланс ≥ 0. Перед дзвінком треба знати, скільки секунд дозволити
// │
// │ ⚠️ ГРОШІ НЕ РАХУЮТЬ У float: 0.1 + 0.2 = 0.30000000000000004.
// │    Рахуй у цілих копійках (центах) або десятих частках копійки, а округлюй один раз, явно.
// │    У БД — тип DECIMAL/NUMERIC, у JS — цілі числа (або BigInt), у Python — decimal.Decimal.
// │
// │ 🗣 На співбесіді спитай, як округлювати, що робити з нулем, з некоректним рядком.
// │    Уточнювальні питання до задачі — це плюс, а не слабкість.
// └──────────────────────────────────────────────────────────────────────

// 1. normalizeUaPhone(raw) — привести український номер до E.164 або повернути null
//   Спершу викинь усе, крім цифр (пробіли, дужки, дефіси, '+').
//   10 цифр, починається з '0'    → '+38' + цифри
//   12 цифр, починається з '380'  → '+' + цифри
//   Інакше → null
//   normalizeUaPhone('(044) 123-45-67') → '+380441234567'
//   normalizeUaPhone('+38 050 111 22 33') → '+380501112233'
//   normalizeUaPhone('12345') → null
// 💡 replace(/\D/g, ''), startsWith, length
function normalizeUaPhone(raw) {
  return todo();
}

// 2. maskPhone(e164) — сховати середину для логів: лишити '+', перші 3 цифри й останні 4
//   maskPhone('+380441234567') → '+380*****4567'
// 💡 slice + '*'.repeat(...)
function maskPhone(e164) {
  return todo();
}

// 3. billedSeconds(duration, first, next) — скільки секунд оплачується за схемою first/next
//   billedSeconds(61, 60, 60) → 120     billedSeconds(31, 30, 6) → 36
//   billedSeconds(10, 30, 6) → 30       billedSeconds(0, 60, 60) → 0
// 💡 якщо duration ≤ first → first; інакше first + Math.ceil((duration - first) / next) * next
function billedSeconds(duration, first, next) {
  return todo();
}

// 4. callCostCents(duration, tariff) — вартість дзвінка в КОПІЙКАХ, ціле число
//   tariff = { pricePerMinCents, first, next, connectFeeCents }
//   вартість = Math.round(оплачені_секунди * pricePerMinCents / 60) + connectFeeCents
//   0 с → 0 (і плату за з'єднання не беремо)
//   callCostCents(61, { pricePerMinCents: 150, first: 60, next: 60, connectFeeCents: 10 }) → 310
// 💡 твоя billedSeconds
function callCostCents(duration, tariff) {
  return todo();
}

// 5. findRate(number, rates) — тариф за НАЙДОВШИМ префіксом
//   rates: [{ prefix: '380', price: 50 }, { prefix: '38050', price: 80 }, ...]
//   number — без '+'. Нема збігу → null. Повертає сам об'єкт тарифу
//   findRate('380501234567', rates) → { prefix: '38050', price: 80 }
// 💡 простий шлях: filter startsWith + max за довжиною.
//    Швидкий: Map prefix → тариф, і пробуй number.slice(0, len) від найдовшого до 1
//    (🎯 Бонус: Trie з блоку 02)
function findRate(number, rates) {
  return todo();
}

// 6. parseCdr(text) — CSV з CDR → масив об'єктів
//   Перший рядок — заголовок: id,caller,callee,start,duration
//   Порожні рядки й рядки, що починаються з '#', пропускати. Пробіли навколо полів обрізати.
//   id і duration → числа, решта — рядки
//   Рядок з неправильною кількістю полів або duration, що не є цілим ≥ 0 → пропустити
// 💡 split(/\r?\n/), split(','), map(trim), Number.isInteger
function parseCdr(text) {
  return todo();
}

// 7. maxConcurrentCalls(calls) — скільки дзвінків максимально йшло ОДНОЧАСНО
//   calls: [{ start, end }] у секундах. Інтервал [start, end): якщо один закінчився в t,
//   а інший почався в t, то це НЕ одночасно
//   maxConcurrentCalls([{ start: 0, end: 10 }, { start: 5, end: 15 }, { start: 10, end: 20 }]) → 2
//   📞 Так оператор рахує ліміт каналів (на скільки одночасних дзвінків має сенс платити)
// 💡 «скан-лінія»: події [час, +1] і [час, -1], сортуй за часом, при рівному часі -1 раніше
function maxConcurrentCalls(calls) {
  return todo();
}

// 8. invoice(cdrs, rates) — рахунок абонента за дзвінками
//   cdrs: [{ callee, duration }], rates: [{ prefix, price (копійок за хвилину) }]
//   Тарифікація 60/60, без плати за з'єднання. Вартість рядка: billedSec * price / 60, Math.round
//   Дзвінки без тарифу не тарифікуються, а йдуть у unrated (масив callee)
//   Результат: { lines: [{ callee, prefix, billedSec, costCents }], totalCents, unrated }
// 💡 зібрати з findRate + billedSeconds. Порядок рядків — як у вхідних даних
function invoice(cdrs, rates) {
  return todo();
}

// 9. maxCallDuration(balanceCents, tariff) — 📞 prepaid: скільки СЕКУНД дозволити дзвінку,
//    щоб callCostCents(секунди, tariff) ≤ balanceCents. Повертає максимум таких секунд
//   tariff як у задачі 4. Якщо не вистачає навіть на перший інтервал → 0
//   Дзвінок обмежено 4 годинами: відповідь не більша за 14400
//   maxCallDuration(310, { pricePerMinCents: 150, first: 60, next: 60, connectFeeCents: 10 }) → 120
// 💡 вартість не спадає зі зростанням секунд → бінарний пошук по секундах (або перебір кроками next)
function maxCallDuration(balanceCents, tariff) {
  return todo();
}

// 10. createRateLimiter(limit, windowMs) — «не більше limit запитів за будь-які windowMs мілісекунд»
//   Повертає функцію allow(nowMs) → true (пропустити) або false (відхилити).
//   Відхилені запити НЕ рахуються. Запит у момент t враховує попередні з (t - windowMs, t]
//   const allow = createRateLimiter(2, 1000);
//   allow(0) → true, allow(100) → true, allow(500) → false, allow(1000) → true (запит з 0 «вийшов»)
//   📞 так захищають API і SIP-сервер від флуду
// 💡 замикання + черга часових міток; викидай старі з голови
function createRateLimiter(limit, windowMs) {
  return todo();
}

// ─────────────── ТЕСТИ (не чіпай) ───────────────
const RATES = [
  { prefix: '380', price: 50 }, { prefix: '38050', price: 80 }, { prefix: '38067', price: 75 },
  { prefix: '48', price: 120 }, { prefix: '1', price: 90 }, { prefix: '1212', price: 70 },
];
const T = { pricePerMinCents: 150, first: 60, next: 60, connectFeeCents: 10 };
const T306 = { pricePerMinCents: 120, first: 30, next: 6, connectFeeCents: 0 };

test('normalizeUaPhone', [
  [() => normalizeUaPhone('(044) 123-45-67'), '+380441234567'],
  [() => normalizeUaPhone('+38 050 111 22 33'), '+380501112233'],
  [() => normalizeUaPhone('380671234567'), '+380671234567'],
  [() => normalizeUaPhone('12345'), null],
  [() => normalizeUaPhone('1441234567'), null, '10 цифр, але не з 0'],
  [() => normalizeUaPhone('+48 221 234 567'), null, 'не український'],
  [() => normalizeUaPhone(''), null],
]);
test('maskPhone', [
  [() => maskPhone('+380441234567'), '+380*****4567'],
  [() => maskPhone('+12125550100'), '+121****0100'],
]);
test('billedSeconds', [
  [() => billedSeconds(61, 60, 60), 120],
  [() => billedSeconds(60, 60, 60), 60, 'рівно хвилина'],
  [() => billedSeconds(1, 60, 60), 60],
  [() => billedSeconds(31, 30, 6), 36],
  [() => billedSeconds(37, 30, 6), 42],
  [() => billedSeconds(10, 30, 6), 30, 'менше першого інтервалу'],
  [() => billedSeconds(0, 60, 60), 0, 'не відповіли'],
  [() => billedSeconds(7, 1, 1), 7],
]);
test('callCostCents', [
  [() => callCostCents(61, T), 310],
  [() => callCostCents(0, T), 0, 'без плати за з\'єднання'],
  [() => callCostCents(31, T306), 72],
  [() => callCostCents(35, T306), 72],
  [() => callCostCents(1, { pricePerMinCents: 100, first: 1, next: 1, connectFeeCents: 0 }), 2, '1.67 → 2'],
]);
test('findRate', [
  [() => findRate('380501234567', RATES), { prefix: '38050', price: 80 }],
  [() => findRate('380441234567', RATES), { prefix: '380', price: 50 }],
  [() => findRate('12125550100', RATES), { prefix: '1212', price: 70 }],
  [() => findRate('13105550100', RATES), { prefix: '1', price: 90 }],
  [() => findRate('999', RATES), null],
  [() => findRate('38', RATES), null, 'номер коротший за префікс'],
  [() => findRate('380501234567', RATES) === RATES[1], true, 'той самий об\'єкт'],
]);
const CDR = `id,caller,callee,start,duration
1, 380441111111, 380501234567, 2026-11-01T09:15:00Z, 125
# тестовий дзвінок
2,380441111111,48221234567,2026-11-01T18:40:00Z,600

3,380441111111,380672223344,2026-11-02T10:00:00Z,abc
4,380441111111,380672223344
5,380442222222,12125550100,2026-11-02T12:30:00Z,-5
6,380442222222,12125550100,2026-11-02T12:30:00Z,0
7,380442222222,12125550100,2026-11-02T12:30:00Z,1.5
`;
test('parseCdr', [
  [() => parseCdr(CDR), [
    { id: 1, caller: '380441111111', callee: '380501234567', start: '2026-11-01T09:15:00Z', duration: 125 },
    { id: 2, caller: '380441111111', callee: '48221234567', start: '2026-11-01T18:40:00Z', duration: 600 },
    { id: 6, caller: '380442222222', callee: '12125550100', start: '2026-11-02T12:30:00Z', duration: 0 },
  ], 'пропущено: коментар, порожній, abc, мало полів, -5, 1.5'],
  [() => parseCdr('id,caller,callee,start,duration\r\n9,a,b,c,1\r\n'), [{ id: 9, caller: 'a', callee: 'b', start: 'c', duration: 1 }], 'Windows-переноси \\r\\n'],
  [() => parseCdr('id,caller,callee,start,duration\n'), []],
]);
test('maxConcurrentCalls', [
  [() => maxConcurrentCalls([{ start: 0, end: 10 }, { start: 5, end: 15 }, { start: 10, end: 20 }]), 2],
  [() => maxConcurrentCalls([]), 0],
  [() => maxConcurrentCalls([{ start: 0, end: 5 }, { start: 5, end: 10 }]), 1, 'кінець = початок → не одночасно'],
  [() => maxConcurrentCalls([{ start: 1, end: 100 }, { start: 2, end: 3 }, { start: 2, end: 4 }, { start: 50, end: 60 }]), 3],
  [() => maxConcurrentCalls([{ start: 10, end: 20 }, { start: 0, end: 30 }, { start: 15, end: 16 }]), 3, 'не відсортовані'],
]);
test('invoice', [
  [() => invoice([{ callee: '380501234567', duration: 61 }, { callee: '999', duration: 10 }, { callee: '48221234567', duration: 0 }], RATES), {
    lines: [
      { callee: '380501234567', prefix: '38050', billedSec: 120, costCents: 160 },
      { callee: '48221234567', prefix: '48', billedSec: 0, costCents: 0 },
    ],
    totalCents: 160,
    unrated: ['999'],
  }],
  [() => invoice([], RATES), { lines: [], totalCents: 0, unrated: [] }],
  [() => invoice([{ callee: '13105550100', duration: 30 }, { callee: '12125550100', duration: 125 }], RATES).totalCents, 90 + 210],
]);
test('maxCallDuration', [
  [() => maxCallDuration(310, T), 120],
  [() => maxCallDuration(309, T), 60],
  [() => maxCallDuration(159, T), 0, 'не вистачає на першу хвилину'],
  [() => maxCallDuration(160, T), 60],
  [() => maxCallDuration(72, T306), 36, 'кінець 6-секундного шматка'],
  [() => maxCallDuration(83, T306), 36, 'на наступний шматок не вистачає'],
  [() => maxCallDuration(1e9, T), 14400, 'ліміт 4 години'],
  [() => maxCallDuration(0, { pricePerMinCents: 0, first: 1, next: 1, connectFeeCents: 0 }), 14400, 'безкоштовний напрямок'],
]);
test('createRateLimiter', [
  [() => { const allow = createRateLimiter(2, 1000); return [0, 100, 500, 1000, 1050, 1100].map(allow); }, [true, true, false, true, false, true], 'вікно ковзає'],
  [() => { const allow = createRateLimiter(1, 10); return [0, 5, 9, 10, 10].map(allow); }, [true, false, false, true, false], 'відхилені не продовжують блокування'],
  [() => { const a = createRateLimiter(1, 100); const b = createRateLimiter(1, 100); return [a(0), b(0)]; }, [true, true], 'у кожного лімітера свій стан'],
]);

run('07 — Телеком і білінг');
