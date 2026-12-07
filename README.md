# LiveCoding: тренажер без ШІ

Три розділи, від простого до вакансії. Скрізь однаковий формат: **теорія → заготовка `return todo()` → автотести**.

| Папка | Що всередині | Запуск |
|---|---|---|
| [`interview-basics/`](interview-basics/README.md) | 9 тем основ JS: типи, `==`, копіювання, `var/let/const` | `node run-all.js` |
| [`practice/`](practice/README.md) | 12 блоків «повернути руки»: рядки, масиви, об'єкти, патерни, async, event loop | `node run-all.js` |
| [`trainee-prep/`](trainee-prep/README.md) | 🎯 під вакансію **Trainee Developer у PortaOne**: Big-O, структури даних, алгоритми, SQL, мережі, Linux, телеком-білінг, Python | `node run-all.js`, `python python/run_all.py` |
| [`trainee-prep/INTERVIEW.md`](trainee-prep/INTERVIEW.md) | план на 14 днів, протокол лайв-кодінгу, банк питань, самопрезентація | — |
| `ManipulateURLParameters.js` | окрема задача з URL (повторно розв'язується у `practice/08`) | `node ManipulateURLParameters.js` |

Вимоги: Node 22+ (SQL-блок використовує вбудований SQLite), Python 3.10+.
