// ═══════════════════════════════════════════════════════════
// 📦 02 — СТРУКТУРИ ДАНИХ
// ❓ Чим масив відрізняється від зв'язного списку? Як влаштована хеш-таблиця?
// ❓ ➕ Стек, черга, купа, дерево, префіксне дерево (trie): що це і де застосовуються?
// Запуск: node 02-data-structures.js
// ═══════════════════════════════════════════════════════════
const { test, run, todo } = require('./_lib/tester');

// ┌───────────────────────────── 📖 ТЕОРІЯ ─────────────────────────────
// │ МАСИВ — суцільний блок пам'яті. Індекс O(1), вставка/видалення в середині O(n).
// │ ЗВ'ЯЗНИЙ СПИСОК — вузли { val, next }. Індексу немає: пошук O(n),
// │   зате вставка/видалення, коли вже стоїш на вузлі, O(1).
// │ СТЕК (LIFO) — останнім зайшов, першим вийшов. push/pop. Виклики функцій, дужки, undo.
// │ ЧЕРГА (FIFO) — першим зайшов, першим вийшов. BFS, черги задач, буфер пакетів.
// │ ХЕШ-ТАБЛИЦЯ — масив «кошиків»: hash(key) % кількість → номер кошика.
// │   Колізія (два ключі в одному кошику) → список у кошику (chaining).
// │   В середньому O(1), у найгіршому O(n). Коли таблиця заповнена, її розширюють (rehash).
// │   JS: Map / Set / об'єкт.  🐍 Python: dict / set.  C++: unordered_map.
// │ КУПА (heap) — дерево в масиві, де батько ≤ дітей (min-heap).
// │   Діти i: 2i+1 і 2i+2. Батько i: Math.floor((i-1)/2).
// │   push/pop O(log n), peek O(1). Черга з пріоритетом, top-K, Дейкстра.
// │   🐍 Python: heapq.  C++: priority_queue.  У JS вбудованої НЕМАЄ — пишуть самі!
// │ ДЕРЕВО — вузли { val, left, right }. BST: ліворуч менші, праворуч більші → пошук O(log n),
// │   якщо дерево збалансоване. Обходи: DFS (pre/in/post-order, рекурсія або стек), BFS (черга).
// │ TRIE (префіксне дерево) — кожен символ є вузлом. Пошук за префіксом O(довжина ключа).
// │   📞 Телеком: тарифи за префіксом номера (380, 38044...) — найдовший збіг префікса.
// │
// │ 🗣 На співбесіді: «Map у JS — хеш-таблиця, тому has/get в середньому O(1).
// │    Колізії розв'язуються ланцюжками або відкритою адресацією».
// └──────────────────────────────────────────────────────────────────────

// ── Готові помічники (не задачі) ──
class ListNode {
  constructor(val, next = null) { this.val = val; this.next = next; }
}
/** [1, 2, 3] → 1 → 2 → 3 */
const listFrom = (arr) => arr.reduceRight((next, val) => new ListNode(val, next), null);
/** 1 → 2 → 3 → [1, 2, 3] */
const listTo = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

class TreeNode {
  constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
/** Дерево з масиву «по рівнях», null означає «немає вузла»: [3, 9, 20, null, null, 15, 7]
 *        3
 *       / \
 *      9   20
 *          / \
 *         15  7                                                       */
function treeFrom(arr) {
  if (!arr.length || arr[0] === null) return null;
  const root = new TreeNode(arr[0]);
  const queue = [root];
  let i = 1;
  for (let h = 0; h < queue.length && i < arr.length; h++) {
    const node = queue[h];
    if (i < arr.length && arr[i] !== null) queue.push((node.left = new TreeNode(arr[i])));
    i++;
    if (i < arr.length && arr[i] !== null) queue.push((node.right = new TreeNode(arr[i])));
    i++;
  }
  return root;
}

// ════════════════════ СТЕК І ЧЕРГА ════════════════════

// 1. MinStack — стек, де getMin() теж O(1)
//   push(x), pop() → повертає зняте значення, top() → верхнє, getMin() → мінімум у стеку
// 💡 другий стек, де на кожному рівні лежить «мінімум на цей момент»
class MinStack {
  constructor() {}
  push(x) { return todo(); }
  pop() { return todo(); }
  top() { return todo(); }
  getMin() { return todo(); }
}

// 2. Queue — черга, де dequeue() O(1). БЕЗ arr.shift()!
//   enqueue(x), dequeue() → перший елемент або undefined, peek(), size()
// 💡 об'єкт/масив + індекс «голови», що просто рухається вперед. Або два стеки
class Queue {
  constructor() {}
  enqueue(x) { return todo(); }
  dequeue() { return todo(); }
  peek() { return todo(); }
  size() { return todo(); }
}

// ════════════════════ ЗВ'ЯЗНИЙ СПИСОК ════════════════════
// head — перший вузол (ListNode) або null

// 3. reverseList(head) — розвернути список, повернути нову голову. Ітеративно, пам'ять O(1)
//   1 → 2 → 3  ⇒  3 → 2 → 1
// 💡 три змінні: prev, cur, next. Намалюй на папері!
function reverseList(head) {
  return todo();
}

// 4. middleNode(head) — середній вузол. Якщо їх два — ДРУГИЙ. За один прохід
//   1 → 2 → 3 → 4 → 5  ⇒ вузол 3;   1 → 2 → 3 → 4  ⇒ вузол 3
// 💡 повільний вказівник +1, швидкий +2
function middleNode(head) {
  return todo();
}

// 5. hasCycle(head) — чи є в списку цикл (хвіст вказує назад на якийсь вузол). Пам'ять O(1)
// 💡 алгоритм Флойда «черепаха і заєць»: якщо цикл є, швидкий наздожене повільного
function hasCycle(head) {
  return todo();
}

// 6. mergeTwoLists(l1, l2) — злити два ВІДСОРТОВАНІ списки в один відсортований
//   1 → 3 → 5  +  2 → 4  ⇒  1 → 2 → 3 → 4 → 5
// 💡 фіктивний вузол-«голова» (dummy) спрощує код
function mergeTwoLists(l1, l2) {
  return todo();
}

// ════════════════════ КУПА, LRU, ХЕШ-ТАБЛИЦЯ, TRIE ════════════════════

// 7. MinHeap — мінімальна купа на масиві
//   push(x), pop() → найменший або undefined, peek() → найменший без видалення, size()
// 💡 push: додай у кінець і «спливай» вгору. pop: перший ↔ останній, зняти, «топи» вниз
class MinHeap {
  constructor() {}
  push(x) { return todo(); }
  pop() { return todo(); }
  peek() { return todo(); }
  size() { return todo(); }
}

// 8. kthLargest(nums, k) — k-те за величиною число. O(n log k), без повного сортування
//   kthLargest([3, 2, 1, 5, 6, 4], 2) → 5
// 💡 твоя MinHeap розміром k: якщо size > k, викидай найменше. Відповідь — peek()
function kthLargest(nums, k) {
  return todo();
}

// 9. LRUCache(capacity) — кеш, що при переповненні викидає ключ, який найдовше не чіпали
//   get(key) → значення або -1 (і робить ключ «свіжим»), put(key, value)
//   Обидві операції O(1)
// 💡 Map пам'ятає порядок вставки: delete + set переносить ключ у кінець.
//    Найстаріший — map.keys().next().value
class LRUCache {
  constructor(capacity) {}
  get(key) { return todo(); }
  put(key, value) { return todo(); }
}

// 10. HashTable — своя хеш-таблиця для РЯДКОВИХ ключів.
//   БЕЗ Map, Set і об'єкта-словника як сховища. Тільки масив кошиків (масивів пар [key, value])
//   set(key, value), get(key) → значення або undefined, has(key), delete(key) → true/false, size()
// 💡 hash: пройди по символах, h = (h * 31 + charCode) % кількістьКошиків
//    🎯 Бонус: коли size > кошиків * 0.75 — збільш кількість кошиків удвічі й переклади все
class HashTable {
  constructor(buckets = 8) {}
  set(key, value) { return todo(); }
  get(key) { return todo(); }
  has(key) { return todo(); }
  delete(key) { return todo(); }
  size() { return todo(); }
}

// 11. Trie — префіксне дерево
//   insert(word), has(word) → чи вставляли саме це слово, startsWith(prefix) → чи є слово з таким початком
// 💡 вузол = { children: {} або Map, end: false }
class Trie {
  constructor() {}
  insert(word) { return todo(); }
  has(word) { return todo(); }
  startsWith(prefix) { return todo(); }
}

// ════════════════════ ДЕРЕВА ════════════════════
// root — TreeNode або null

// 12. maxDepth(root) — кількість рівнів
//   [3, 9, 20, null, null, 15, 7] → 3
// 💡 рекурсія: 1 + max(ліве, праве)
function maxDepth(root) {
  return todo();
}

// 13. levelOrder(root) — значення по рівнях (BFS)
//   [3, 9, 20, null, null, 15, 7] → [[3], [9, 20], [15, 7]]
// 💡 черга; на кожному кроці обробляй стільки вузлів, скільки їх у черзі на початку рівня
function levelOrder(root) {
  return todo();
}

// 14. isValidBST(root) — чи це правильне бінарне дерево пошуку (ліве піддерево < вузол < праве)
//   [2, 1, 3] → true      [5, 1, 4, null, null, 3, 6] → false (3 праворуч від 5)
// 💡 передавай у рекурсію межі (min, max), а не порівнюй тільки з дітьми
function isValidBST(root) {
  return todo();
}

// ─────────────── ТЕСТИ (не чіпай) ───────────────
test('MinStack', [
  [() => { const s = new MinStack(); s.push(3); s.push(5); s.push(1); return s.getMin(); }, 1],
  [() => { const s = new MinStack(); s.push(3); s.push(5); s.push(1); s.pop(); return s.getMin(); }, 3, 'після pop мінімум повертається'],
  [() => { const s = new MinStack(); s.push(2); s.push(2); s.push(1); s.pop(); s.pop(); return s.getMin(); }, 2, 'дублі мінімуму'],
  [() => { const s = new MinStack(); s.push(4); s.push(7); return [s.pop(), s.top()]; }, [7, 4], '[що повернув pop, top після нього]'],
]);
test('Queue', [
  [() => { const q = new Queue(); q.enqueue(1); q.enqueue(2); q.enqueue(3); return [q.dequeue(), q.dequeue(), q.size()]; }, [1, 2, 1], '[dequeue, dequeue, size]'],
  [() => new Queue().dequeue(), undefined, 'порожня черга'],
  [() => { const q = new Queue(); q.enqueue('a'); q.dequeue(); q.enqueue('b'); return [q.peek(), q.size()]; }, ['b', 1], '[peek, size] після змішаних операцій'],
  [() => { const q = new Queue(); for (let i = 0; i < 1e5; i++) q.enqueue(i); let s = 0; for (let i = 0; i < 1e5; i++) s += q.dequeue(); return [s, q.size()]; }, [4999950000, 0], '100 000 операцій (з shift було б повільно)'],
  [() => Queue.toString().includes('.shift('), false, 'у коді немає .shift('],
]);
test('reverseList', [
  [() => listTo(reverseList(listFrom([1, 2, 3]))), [3, 2, 1]],
  [() => listTo(reverseList(listFrom([1]))), [1]],
  [() => reverseList(null), null, 'порожній список'],
  [() => listTo(reverseList(listFrom([1, 2]))), [2, 1]],
]);
test('middleNode', [
  [() => middleNode(listFrom([1, 2, 3, 4, 5])).val, 3],
  [() => middleNode(listFrom([1, 2, 3, 4])).val, 3, 'парна довжина → другий'],
  [() => middleNode(listFrom([7])).val, 7],
  [() => { const h = listFrom([1, 2, 3]); return middleNode(h) === h.next; }, true, 'повертає сам вузол, а не копію'],
]);
test('hasCycle', [
  [() => hasCycle(listFrom([1, 2, 3])), false],
  [() => { const h = listFrom([1, 2, 3, 4]); h.next.next.next.next = h.next; return hasCycle(h); }, true, '4 → 2'],
  [() => { const h = listFrom([1]); h.next = h; return hasCycle(h); }, true, 'вузол сам на себе'],
  [() => hasCycle(null), false],
]);
test('mergeTwoLists', [
  [() => listTo(mergeTwoLists(listFrom([1, 3, 5]), listFrom([2, 4]))), [1, 2, 3, 4, 5]],
  [() => listTo(mergeTwoLists(null, listFrom([1]))), [1]],
  [() => mergeTwoLists(null, null), null],
  [() => listTo(mergeTwoLists(listFrom([1, 1]), listFrom([1, 2]))), [1, 1, 1, 2], 'однакові значення'],
]);
test('MinHeap', [
  [() => { const h = new MinHeap(); [5, 3, 8, 1, 9, 2].forEach((x) => h.push(x)); return [h.peek(), h.size()]; }, [1, 6], '[peek, size]'],
  [() => { const h = new MinHeap(); [5, 3, 8, 1, 9, 2, 2].forEach((x) => h.push(x)); const out = []; while (h.size()) out.push(h.pop()); return out; }, [1, 2, 2, 3, 5, 8, 9], 'pop по черзі → відсортовано'],
  [() => new MinHeap().pop(), undefined],
  [() => { const h = new MinHeap(); const xs = Array.from({ length: 200 }, (_, i) => (i * 37) % 101); xs.forEach((x) => h.push(x)); const out = []; while (h.size()) out.push(h.pop()); return out.every((x, i) => i === 0 || out[i - 1] <= x); }, true, '200 чисел'],
]);
test('kthLargest', [
  [() => kthLargest([3, 2, 1, 5, 6, 4], 2), 5],
  [() => kthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4), 4, 'з дублями'],
  [() => kthLargest([1], 1), 1],
  [() => kthLargest([-1, -5, -3], 3), -5],
]);
test('LRUCache', [
  [() => { const c = new LRUCache(2); c.put(1, 'a'); c.put(2, 'b'); return c.get(1); }, 'a'],
  [() => { const c = new LRUCache(2); c.put(1, 'a'); c.put(2, 'b'); c.get(1); c.put(3, 'c'); return [c.get(2), c.get(1), c.get(3)]; }, [-1, 'a', 'c'], 'get(1) освіжив 1 → викинуто 2'],
  [() => { const c = new LRUCache(2); c.put(1, 'a'); c.put(2, 'b'); c.put(1, 'A'); c.put(3, 'c'); return [c.get(1), c.get(2)]; }, ['A', -1], 'put існуючого ключа теж освіжає'],
  [() => new LRUCache(1).get(5), -1],
]);
test('HashTable', [
  [() => { const t = new HashTable(); t.set('a', 1); t.set('b', 2); return [t.get('a'), t.get('b'), t.get('c')]; }, [1, 2, undefined]],
  [() => { const t = new HashTable(); t.set('a', 1); t.set('a', 5); return [t.get('a'), t.size()]; }, [5, 1], 'перезапис не дублює'],
  [() => { const t = new HashTable(); t.set('x', 1); return [t.delete('x'), t.delete('x'), t.has('x'), t.size()]; }, [true, false, false, 0]],
  [() => { const t = new HashTable(2); for (let i = 0; i < 100; i++) t.set('k' + i, i); let ok = true; for (let i = 0; i < 100; i++) ok &&= t.get('k' + i) === i; return [ok, t.size()]; }, [true, 100], '100 ключів у 2 кошиках (колізії!)'],
  [() => /new (Map|Set)\b/.test(HashTable.toString()), false, 'без Map і Set'],
]);
test('Trie', [
  [() => { const t = new Trie(); t.insert('apple'); return [t.has('apple'), t.has('app'), t.startsWith('app')]; }, [true, false, true]],
  [() => { const t = new Trie(); t.insert('apple'); t.insert('app'); return t.has('app'); }, true],
  [() => { const t = new Trie(); t.insert('380'); t.insert('38044'); return [t.startsWith('3804'), t.startsWith('381'), t.has('3804')]; }, [true, false, false], 'префікси номерів'],
  [() => new Trie().startsWith('a'), false],
]);
test('maxDepth', [
  [() => maxDepth(treeFrom([3, 9, 20, null, null, 15, 7])), 3],
  [() => maxDepth(null), 0],
  [() => maxDepth(treeFrom([1, null, 2, null, 3])), 3, 'дерево-«палиця»'],
]);
test('levelOrder', [
  [() => levelOrder(treeFrom([3, 9, 20, null, null, 15, 7])), [[3], [9, 20], [15, 7]]],
  [() => levelOrder(null), []],
  [() => levelOrder(treeFrom([1, 2, 3, 4, null, null, 5])), [[1], [2, 3], [4, 5]]],
]);
test('isValidBST', [
  [() => isValidBST(treeFrom([2, 1, 3])), true],
  [() => isValidBST(treeFrom([5, 1, 4, null, null, 3, 6])), false],
  [() => isValidBST(treeFrom([5, 4, 6, null, null, 3, 7])), false, '3 праворуч від 5, хоч і ліворуч від 6'],
  [() => isValidBST(null), true],
  [() => isValidBST(treeFrom([2, 2])), false, 'рівні значення — не BST'],
]);

run('02 — Структури даних');
