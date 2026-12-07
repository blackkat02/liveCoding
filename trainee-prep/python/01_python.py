# ═══════════════════════════════════════════════════════════
# 📦 PY-01 — PYTHON НА СПІВБЕСІДІ: пастки мови + «пітонічний» лайв-кодінг
# ❓ Змінні й незмінні типи, is vs ==, аргументи за замовчуванням, генератори,
#    декоратори, dunder-методи, Counter / defaultdict / groupby
# Запуск: python 01_python.py        одна задача: python 01_python.py 3
# ═══════════════════════════════════════════════════════════
from _tester import test, ex, run, todo
import re  # noqa: F401  (знадобиться)
from collections import Counter, defaultdict  # noqa: F401
from itertools import groupby  # noqa: F401

# ┌───────────────────────────── 📖 ТЕОРІЯ ─────────────────────────────
# │ ЗМІННІ (mutable): list, dict, set, свої об'єкти. НЕЗМІННІ: int, float, str, tuple, frozenset.
# │ Присвоєння НЕ копіює: b = a — це те саме посилання (як у JS з об'єктами).
# │ Копії: a[:] / list(a) / a.copy() — поверхневі; copy.deepcopy(a) — глибока.
# │ == порівнює ЗНАЧЕННЯ (__eq__), is — чи це ТОЙ САМИЙ об'єкт (JS === для об'єктів ≈ is).
# │ x is None — правильна перевірка на None.
# │
# │ Аргумент за замовчуванням обчислюється ОДИН раз, коли створюється функція:
# │   def f(x, acc=[]):  ← той самий список між викликами! Правильно: acc=None, а всередині створити.
# │
# │ // — ділення з округленням ВНИЗ (до -∞): -7 // 2 == -4. % має знак дільника.
# │ round(2.5) == 2 — «банківське» округлення до парного.
# │ 0.1 + 0.2 != 0.3 — як і в JS (IEEE 754). Гроші — decimal.Decimal або цілі копійки.
# │
# │ Генератор (yield) — лінивий: значення рахуються по одному, пам'ять O(1).
# │   (x * 2 for x in data) — генераторний вираз, [ ... ] — список одразу.
# │ Декоратор — функція, що приймає функцію й повертає обгортку. functools.wraps зберігає ім'я.
# │   Декоратор з параметрами = функція, що ПОВЕРТАЄ декоратор (три рівні вкладеності).
# │ Dunder-методи: __init__, __repr__, __eq__, __lt__, __add__, __len__, __iter__, __hash__.
# │   Якщо визначив __eq__, а __hash__ ні, об'єкт стає НЕхешованим (не покладеш у set).
# │ GIL: потоки CPython не виконують байткод паралельно. Для CPU — multiprocessing,
# │   для I/O — threading або asyncio.
# │
# │ 🗣 JS ↔ Python: map/filter → list comprehension; Map → dict; Set → set;
# │    reduce → sum/Counter/цикл; async/await є в обох; деструктуризація ↔ розпаковка a, *rest = xs.
# └──────────────────────────────────────────────────────────────────────


# 1. ПЕРЕДБАЧ (не запускай!) — поверни список з 12 відповідей
#   [0] [1, 2, 3][-1]        [1] 'abcdef'[1:4]      [2] 'abcdef'[::-1]    [3] 7 // 2
#   [4] -7 // 2              [5] 7 % -3             [6] 0.1 + 0.2 == 0.3  [7] bool([])
#   [8] [1, 2] * 2           [9] round(2.5)         [10] len({1, 1, 2})   [11] 'a,b,,c'.split(',')
def predict_basics():
    return todo()


# 2. ПЕРЕДБАЧ — що буде в r? Список з 7 відповідей (код дивись у тестах нижче, але
#    спершу прочитай тут і подумай!)
#   [0] a = [1, 2]; b = a; b.append(3); r = a
#   [1] a = [1, 2]; b = a[:]; b.append(3); r = a
#   [2] def f(x, acc=[]): acc.append(x); return acc
#       f(1); r = f(2)
#   [3] m = [[0] * 2] * 2; m[0][0] = 1; r = m
#   [4] x = [1, 2]; y = [1, 2]; r = (x == y, x is y)
#   [5] t = ([1],); t[0].append(2); r = t
#   [6] d = {}; d.setdefault('k', []).append(1); d.setdefault('k', []).append(2); r = d
def predict_mutability():
    return todo()


# 3. word_freq(text) — частота слів: слова з латинських літер (і апострофа), регістр не важливий
#   word_freq("It's a test. A TEST!") → {"it's": 1, 'a': 2, 'test': 2}
# 💡 re.findall + Counter, повернути звичайний dict
def word_freq(text):
    return todo()


# 4. top_k_frequent(nums, k) — k найчастіших чисел; при рівній частоті менше число раніше
#   top_k_frequent([1, 1, 1, 2, 2, 3], 2) → [1, 2]
# 💡 Counter + sorted(key=lambda ...) з кортежем (-частота, число)
def top_k_frequent(nums, k):
    return todo()


# 5. flatten(nested) — ГЕНЕРАТОР, що віддає всі не-списки з довільно вкладених списків
#   list(flatten([1, [2, [3, [4]]], 'ab'])) → [1, 2, 3, 4, 'ab']   (рядок НЕ розбивати)
# 💡 yield / yield from, isinstance(x, list)
def flatten(nested):
    return todo()


# 6. chunks(iterable, n) — ГЕНЕРАТОР списків по n елементів (останній може бути коротшим)
#   list(chunks(range(7), 3)) → [[0, 1, 2], [3, 4, 5], [6]]
#   Має працювати з будь-яким ітерованим, навіть нескінченним генератором (не роби list(iterable)!)
# 💡 itertools.islice або накопичуй у список і yield, коли набралось n
def chunks(iterable, n):
    return todo()


# 7. rle(s) — стиснення серій через itertools.groupby
#   rle('aaabccdddd') → 'a3b1c2d4'
# 💡 groupby(s) дає пари (символ, ітератор групи)
def rle(s):
    return todo()


# 8. group_by(items, key) — dict: результат key(item) → список items у вихідному порядку
#   group_by(['apple', 'avocado', 'banana'], lambda w: w[0]) → {'a': ['apple', 'avocado'], 'b': ['banana']}
# 💡 defaultdict(list), повернути dict(...)
def group_by(items, key):
    return todo()


# 9. memoize — ДЕКОРАТОР, що кешує результат за аргументами (тільки позиційні, хешовані)
#   @memoize
#   def slow_square(x): ...     ← другий виклик з тим самим x не викликає функцію
#   Обгортка має зберегти __name__ оригінальної функції
# 💡 dict-кеш у замиканні, ключ — кортеж args, functools.wraps
def memoize(fn):
    return todo()


# 10. retry(times) — ДЕКОРАТОР З ПАРАМЕТРОМ: якщо функція кидає виняток, повторити,
#     усього не більше times спроб. Не вдалось → прокинути ОСТАННІЙ виняток
#   @retry(3)
#   def flaky(): ...
# 💡 retry(times) повертає decorator(fn), а він повертає wrapper(*args, **kwargs)
def retry(times):
    return todo()


# 11. Money — клас грошей у КОПІЙКАХ (int) з валютою
#   Money(150, 'UAH') + Money(50, 'UAH') → Money(200, 'UAH')
#   Додавання різних валют → ValueError
#   == за сумою й валютою; < тільки для однієї валюти (інакше ValueError)
#   repr(Money(1505, 'UAH')) → "Money(15.05 UAH)"
#   Можна класти в set (однакові гроші — один елемент)
# 💡 __init__, __add__, __eq__, __lt__, __hash__, __repr__. f'{x:.2f}' або divmod
class Money:
    def __init__(self, cents, currency):
        todo()


# 12. is_valid_brackets(s) — класика, але по-пітонячому
#   '({[]})' → True    '([)]' → False
# 💡 стек = список (append/pop), словник пар закриваюча → відкриваюча
def is_valid_brackets(s):
    return todo()


# 13. parse_cdr(lines) — 📞 список рядків 'caller;callee;duration' → список dict.
#   Пропускати порожні рядки й рядки з помилками (не 3 поля, duration не ціле ≥ 0).
#   Поля обрізати від пробілів. duration → int
#   parse_cdr(['380441;380502;125', 'bad', ' 1 ; 2 ; 0 ']) →
#     [{'caller': '380441', 'callee': '380502', 'duration': 125}, {'caller': '1', 'callee': '2', 'duration': 0}]
# 💡 str.split, str.strip, str.isdigit, try/except ValueError, list comprehension
def parse_cdr(lines):
    return todo()


# ─────────────── ТЕСТИ (не чіпай) ───────────────
test('predict_basics', [
    (f'predict_basics()[{i}]', eval(e)) for i, e in enumerate([
        "[1, 2, 3][-1]", "'abcdef'[1:4]", "'abcdef'[::-1]", "7 // 2", "-7 // 2", "7 % -3",
        "0.1 + 0.2 == 0.3", "bool([])", "[1, 2] * 2", "round(2.5)", "len({1, 1, 2})", "'a,b,,c'.split(',')",
    ])
])
_MUT = [
    "a = [1, 2]; b = a; b.append(3); r = a",
    "a = [1, 2]; b = a[:]; b.append(3); r = a",
    "def f(x, acc=[]):\n    acc.append(x)\n    return acc\nf(1); r = f(2)",
    "m = [[0] * 2] * 2; m[0][0] = 1; r = m",
    "x = [1, 2]; y = [1, 2]; r = (x == y, x is y)",
    "t = ([1],); t[0].append(2); r = t",
    "d = {}; d.setdefault('k', []).append(1); d.setdefault('k', []).append(2); r = d",
]
test('predict_mutability', [(f'predict_mutability()[{i}]', ex(c)) for i, c in enumerate(_MUT)])
test('word_freq', [
    ("word_freq(\"It's a test. A TEST!\")", {"it's": 1, 'a': 2, 'test': 2}),
    ("word_freq('')", {}),
    ("word_freq('one, two; one... ONE')", {'one': 3, 'two': 1}),
    ("type(word_freq('a'))", dict),
])
test('top_k_frequent', [
    ('top_k_frequent([1, 1, 1, 2, 2, 3], 2)', [1, 2]),
    ('top_k_frequent([5, 3, 5, 3, 1], 2)', [3, 5]),
    ('top_k_frequent([4], 1)', [4]),
    ('top_k_frequent([1, 2, 3], 5)', [1, 2, 3]),
])
test('flatten', [
    ("list(flatten([1, [2, [3, [4]]], 'ab']))", [1, 2, 3, 4, 'ab']),
    ('list(flatten([]))', []),
    ('list(flatten([[], [[]], 0]))', [0]),
    ("type(flatten([1])).__name__", 'generator'),
])
test('chunks', [
    ('list(chunks(range(7), 3))', [[0, 1, 2], [3, 4, 5], [6]]),
    ('list(chunks([], 2))', []),
    ('list(chunks([1, 2], 2))', [[1, 2]]),
    ("__import__('itertools').islice(chunks(__import__('itertools').count(), 2), 2).__next__()", [0, 1]),
])
test('rle', [
    ("rle('aaabccdddd')", 'a3b1c2d4'),
    ("rle('')", ''),
    ("rle('aabbaa')", 'a2b2a2'),
])
test('group_by', [
    ("group_by(['apple', 'avocado', 'banana'], lambda w: w[0])", {'a': ['apple', 'avocado'], 'b': ['banana']}),
    ('group_by([1, 2, 3, 4], lambda x: x % 2 == 0)', {False: [1, 3], True: [2, 4]}),
    ('group_by([], len)', {}),
    ('type(group_by([1], str))', dict),
])
_calls = []


def _square(x):
    _calls.append(x)
    return x * x


def _memo_check():
    _calls.clear()
    sq = memoize(_square)
    return [sq(3), sq(3), sq(4), len(_calls), sq.__name__]


def _retry_check(fail_times, times):
    state = {'n': 0}

    @retry(times)
    def flaky(x):
        state['n'] += 1
        if state['n'] <= fail_times:
            raise ConnectionError(f'спроба {state["n"]}')
        return x * 10

    try:
        return ('ok', flaky(4), state['n'])
    except ConnectionError as e:
        return ('error', str(e), state['n'])


test('memoize', [('_memo_check()', [9, 9, 16, 2, '_square'])])
test('retry', [
    ('_retry_check(0, 3)', ('ok', 40, 1)),
    ('_retry_check(2, 3)', ('ok', 40, 3)),
    ('_retry_check(3, 3)', ('error', 'спроба 3', 3)),
])
test('Money', [
    ("Money(150, 'UAH') + Money(50, 'UAH') == Money(200, 'UAH')", True),
    ("Money(1, 'UAH') == Money(1, 'USD')", False),
    ("repr(Money(1505, 'UAH'))", 'Money(15.05 UAH)'),
    ("repr(Money(7, 'USD'))", 'Money(0.07 USD)'),
    ("Money(1, 'UAH') < Money(2, 'UAH')", True),
    ("len({Money(5, 'UAH'), Money(5, 'UAH'), Money(5, 'USD')})", 2),
    ("_raises(lambda: Money(1, 'UAH') + Money(1, 'USD'))", 'ValueError'),
    ("_raises(lambda: Money(1, 'UAH') < Money(1, 'USD'))", 'ValueError'),
])


def _raises(fn):
    try:
        fn()
    except Exception as e:  # noqa: BLE001
        return type(e).__name__
    return 'нічого не кинуто'


test('is_valid_brackets', [
    ("is_valid_brackets('({[]})')", True),
    ("is_valid_brackets('([)]')", False),
    ("is_valid_brackets('')", True),
    ("is_valid_brackets(']')", False),
    ("is_valid_brackets('((')", False),
])
test('parse_cdr', [
    ("parse_cdr(['380441;380502;125', 'bad', ' 1 ; 2 ; 0 '])",
     [{'caller': '380441', 'callee': '380502', 'duration': 125}, {'caller': '1', 'callee': '2', 'duration': 0}]),
    ("parse_cdr(['', 'a;b;-1', 'a;b;1.5', 'a;b;x', 'a;b;c;1'])", []),
    ('parse_cdr([])', []),
])

run('PY-01 — Python')
