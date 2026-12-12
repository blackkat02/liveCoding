// ═══════════════════════════════════════════════════════════
// 📦 01 — СКЛАДНІСТЬ АЛГОРИТМІВ (Big-O)
// ❓ Що таке Big-O? Яка складність у includes, has, sort, shift?
// ❓ ➕ Як переписати O(n²) на O(n)? (найчастіше прохання на лайв-кодінгу)
// Запуск: node 01-complexity.js
// ═══════════════════════════════════════════════════════════
const { test, quiz, run, todo } = require('./_lib/tester');

// ┌───────────────────────────── 📖 ТЕОРІЯ ─────────────────────────────
// │ Big-O показує, як росте час (або пам'ять), коли росте вхід n.
// │ Константи й молодші доданки відкидаємо: O(2n + 5) → O(n), O(n² + n) → O(n²).
// │
// │   O(1)        звертання за індексом, Map/Set get/has/set, push/pop
// │   O(log n)    бінарний пошук; цикл, де i *= 2 або n /= 2
// │   O(n)        один прохід: for, map, filter, includes, indexOf, slice, new Set(arr)
// │   O(n log n)  хороші сортування: sort, merge sort, quick sort (в середньому)
// │   O(n²)       два вкладені цикли по тому самому масиву
// │   O(2^n)      наївна рекурсія з двома гілками (fib(n-1) + fib(n-2))
// │
// │ Два РІЗНІ масиви — дві змінні:
// │   цикл по a, ПОТІМ цикл по b    → O(n + m)
// │   цикл по a, ВСЕРЕДИНІ b.includes → O(n * m)
// │
// │ Пастки JS:
// │   arr.shift() / arr.unshift() → O(n): усі елементи зсуваються на одну позицію
// │   arr.push() → O(1) «амортизовано»: зрідка масив переїжджає в більший блок пам'яті
// │   str += 'x' у циклі → кожен раз новий рядок (рядки незмінні)
// │
// │ Головний прийом «O(n²) → O(n)»: замість внутрішнього циклу-пошуку
// │ один раз склади Map/Set, і пошук стане O(1). Платиш пам'яттю O(n).
// │
// │ 🐍 Python: те саме. `x in list` → O(n), `x in set/dict` → O(1), list.pop(0) → O(n)
// │    (тому в Python беруть collections.deque).
// │
// │ 🗣 На співбесіді після кожного рішення сам скажи: «Час O(...), пам'ять O(...)».
// │    Якщо рішення O(n²), назви це і запропонуй, як покращити.
// └──────────────────────────────────────────────────────────────────────

// 1. КВІЗ (не запускай!) — поверни масив з 14 відповідей-рядків.
//    Пиши ТОЧНО одним з варіантів:
//    'O(1)'  'O(log n)'  'O(n)'  'O(n log n)'  'O(n^2)'  'O(2^n)'  'O(n + m)'  'O(n * m)'
//    (n — довжина arr або a, m — довжина b, map і set уже створені)
//
//   [0]  arr[5]
//   [1]  arr.includes(x)
//   [2]  map.has(x)
//   [3]  arr.sort((x, y) => x - y)
//   [4]  бінарний пошук у відсортованому arr
//   [5]  for (const x of arr) for (const y of arr) {...}
//   [6]  for (const x of a) {...}   for (const y of b) {...}    ← два цикли один за одним
//   [7]  for (const x of a) { if (b.includes(x)) {...} }
//   [8]  arr.shift()
//   [9]  arr.push(x)
//   [10] const fib = (n) => n < 2 ? n : fib(n - 1) + fib(n - 2)
//   [11] for (let i = 1; i < n; i *= 2) {...}
//   [12] new Set(arr)
//   [13] for (const x of a) { if (setB.has(x)) {...} }        ← setB = new Set(b) вже готовий
function quizBigO() {
  return ['O(1)', 'O(n)', 'O(1)', 'O(n log n)', 'O(log n)', 'O(n^2)', 'O(n + m)', 'O(n * m)', 'O(n)', 'O(1)', 'O(2^n)', 'O(log n)', 'O(n)', 'O(n)'];
}

// 2. intersection(a, b) — елементи a, які є і в b. Порядок як в a, без повторів. O(n + m)!
//   intersection([1, 2, 2, 3, 4], [2, 4, 6]) → [2, 4]
//   intersection(['x', 'y'], [])             → []
function intersection(a, b) {
  const aSet = new Set(a);
  const bSet = new Set(b);
  return [...aSet.intersection(bSet)];
}

// 3. firstDuplicate(arr) — елемент, ДРУГА поява якого стоїть найраніше. Нема повторів → null. O(n)
//   firstDuplicate([2, 1, 3, 5, 3, 2]) → 3   (друга 3 на індексі 4, друга 2 — на 5)
//   firstDuplicate([1, 2, 3])          → null
// 💡 йди зліва направо й пам'ятай, що вже бачив
function firstDuplicate(arr) {
  set = new Set()

  for (const num of arr) {
    if (set.has(num)) return num

    set.add(num)
  }

  return null;
}

// 4. countPairs(nums, k) — кількість пар індексів i < j, де nums[i] + nums[j] === k. O(n)
//   countPairs([1, 5, 7, -1], 6)  → 2   ([1,5] і [7,-1])
//   countPairs([1, 1, 1], 2)      → 3   (пари індексів 0-1, 0-2, 1-2)
// 💡 Map: число → скільки разів уже бачив. Для кожного x додай, скільки разів бачив k - x
function countPairs(nums, k) {
  const map = new Map()
  // nums.reduce((acc, num) => acc.set(num, (acc.get(num) ?? 0) + 1), acc)
  // for (const num of nums) {
  //   if (map.has(num - k))
  // }


  // return acc;
}

// 5. longestConsecutive(nums) — довжина найдовшої послідовності чисел, що йдуть підряд
//    (n, n+1, n+2...). Порядок у масиві будь-який. БЕЗ сортування, O(n)
//   longestConsecutive([100, 4, 200, 1, 3, 2]) → 4   (1, 2, 3, 4)
//   longestConsecutive([])                     → 0
// 💡 Set. Починай рахувати тільки з x, у якого немає x - 1 у Set
function longestConsecutive(nums) {
  return todo();
}

// 6. productExceptSelf(nums) — масив, де кожен елемент дорівнює добутку всіх ІНШИХ.
//    БЕЗ ділення, O(n)
//   productExceptSelf([1, 2, 3, 4]) → [24, 12, 8, 6]
// 💡 два проходи: добуток усього ЛІВОРУЧ, потім помножити на добуток ПРАВОРУЧ
function productExceptSelf(nums) {
  return todo();
}

// 7. subarraySumCount(nums, k) — скільки суцільних підмасивів мають суму k. O(n)
//   subarraySumCount([1, 1, 1], 2)    → 2
//   subarraySumCount([1, 2, 3], 3)    → 2   ([1,2] і [3])
//   Числа можуть бути від'ємні, тому ковзне вікно НЕ працює!
// 💡 префіксні суми + Map «сума → скільки разів траплялась». Шукай prefix - k
function subarraySumCount(nums, k) {
  return todo();
}

// 8. isSubsequence(s, t) — чи можна отримати s з t, викресливши якісь символи (порядок не міняти)
//   isSubsequence('abc', 'ahbgdc') → true
//   isSubsequence('axc', 'ahbgdc') → false
// 💡 два вказівники, один прохід по t
function isSubsequence(s, t) {
  return todo();
}

// ─────────────── ТЕСТИ (не чіпай і не підглядай у відповіді квізу) ───────────────
quiz('quizBigO', quizBigO, [
  ['arr[5]', 'O(1)'],
  ['arr.includes(x)', 'O(n)'],
  ['map.has(x)', 'O(1)'],
  ['arr.sort', 'O(n log n)'],
  ['бінарний пошук', 'O(log n)'],
  ['вкладені цикли по arr', 'O(n^2)'],
  ['два цикли один за одним', 'O(n + m)'],
  ['цикл по a + b.includes', 'O(n * m)'],
  ['arr.shift()', 'O(n)'],
  ['arr.push(x)', 'O(1)'],
  ['наївний fib', 'O(2^n)'],
  ['i *= 2', 'O(log n)'],
  ['new Set(arr)', 'O(n)'],
  ['цикл по a + setB.has', 'O(n)'],
]);
test('intersection', [
  [() => intersection([1, 2, 2, 3, 4], [2, 4, 6]), [2, 4]],
  [() => intersection(['x', 'y'], []), []],
  [() => intersection([], [1]), []],
  [() => intersection([3, 1, 3, 1], [1, 3]), [3, 1], 'порядок як в a, без повторів'],
  [() => intersection([1, '1'], ['1']), ['1'], 'строге порівняння'],
]);
test('firstDuplicate', [
  [() => firstDuplicate([2, 1, 3, 5, 3, 2]), 3],
  [() => firstDuplicate([1, 2, 3]), null],
  [() => firstDuplicate([]), null],
  [() => firstDuplicate([0, 0]), 0, 'falsy-значення теж дубль'],
  [() => firstDuplicate([1, 2, 1, 2]), 1],
]);
test('countPairs', [
  [() => countPairs([1, 5, 7, -1], 6), 2],
  [() => countPairs([1, 1, 1], 2), 3],
  [() => countPairs([1, 5, 7, -1, 5], 6), 3],
  [() => countPairs([3], 6), 0, 'елемент не пара сам собі'],
  [() => countPairs([], 0), 0],
]);
test('longestConsecutive', [
  [() => longestConsecutive([100, 4, 200, 1, 3, 2]), 4],
  [() => longestConsecutive([]), 0],
  [() => longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]), 9],
  [() => longestConsecutive([1, 2, 2, 3]), 3, 'дублі не ламають'],
  [() => longestConsecutive([-2, -1, 0, 10]), 3, "від'ємні"],
]);
test('productExceptSelf', [
  [() => productExceptSelf([1, 2, 3, 4]), [24, 12, 8, 6]],
  [() => productExceptSelf([2, 3]), [3, 2]],
  [() => productExceptSelf([1, 0, 3]), [0, 3, 0], 'нуль у масиві'],
  [() => productExceptSelf([-1, 2, -3]), [-6, 3, -2]],
]);
test('subarraySumCount', [
  [() => subarraySumCount([1, 1, 1], 2), 2],
  [() => subarraySumCount([1, 2, 3], 3), 2],
  [() => subarraySumCount([1, -1, 0], 0), 3, "від'ємні й нулі"],
  [() => subarraySumCount([3, 4, 7, 2, -3, 1, 4, 2], 7), 4],
  [() => subarraySumCount([], 0), 0],
]);
test('isSubsequence', [
  [() => isSubsequence('abc', 'ahbgdc'), true],
  [() => isSubsequence('axc', 'ahbgdc'), false],
  [() => isSubsequence('', 'abc'), true, 'порожній рядок — завжди так'],
  [() => isSubsequence('aa', 'a'), false],
  [() => isSubsequence('cb', 'abc'), false, 'порядок важливий'],
]);

run('01 — Складність (Big-O)');
