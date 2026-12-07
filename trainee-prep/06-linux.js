// ═══════════════════════════════════════════════════════════
// 📦 06 — LINUX: права, процеси, потоки, конвеєри
// ❓ Що означає chmod 755? Як знайти й убити процес? Що робить 2>&1?
// ❓ ➕ Як з логу дістати топ-10 IP одним рядком у bash?
// Запуск: node 06-linux.js
// Команди з теорії тренуй у WSL / Git Bash / Docker (`docker run -it ubuntu bash`)
// ═══════════════════════════════════════════════════════════
const { test, quiz, run, todo } = require('./_lib/tester');

// ┌───────────────────────────── 📖 ТЕОРІЯ ─────────────────────────────
// │ ── Файли й навігація ──
// │  pwd, ls -la, cd, mkdir -p, touch, cp -r, mv, rm -rf, cat, less, head -n, tail -n, tail -f
// │  find . -name '*.log' -mtime -1     ← пошук файлів
// │  du -sh *, df -h                    ← хто з'їв диск
// │  ln -s ціль посилання               ← символьне посилання
// │  Шлях: / — корінь, ~ — домашня, . — тут, .. — на рівень вище
// │
// │ ── Права ──
// │  -rwxr-xr-- : тип(- файл, d каталог, l посилання) | власник | група | інші
// │  r=4 w=2 x=1 → rwx=7, r-x=5, r--=4. chmod 755 file = rwxr-xr-x
// │  chmod +x script.sh, chown user:group file, sudo — від імені root
// │  Для КАТАЛОГУ x означає «можна зайти» (cd), r — «можна подивитись список».
// │
// │ ── Процеси ──
// │  ps aux | grep node, top / htop, kill PID (SIGTERM 15 — «завершись акуратно»),
// │  kill -9 PID (SIGKILL — вбити, перехопити не можна), Ctrl+C = SIGINT (2),
// │  команда & — у фон, jobs, fg, nohup. systemctl status|start|restart nginx, journalctl -u nginx -f
// │
// │ ── Потоки й перенаправлення ──
// │  0 stdin, 1 stdout, 2 stderr
// │  cmd > out.txt (перезаписати), >> (дописати), 2> err.txt, > all.txt 2>&1 (обидва в один файл)
// │  cmd < in.txt, /dev/null — «чорна діра»
// │  $? — код виходу останньої команди: 0 = успіх, не 0 = помилка (127 — команду не знайдено)
// │  a && b (b тільки якщо a успішна), a || b (b тільки якщо a впала), a ; b (завжди)
// │
// │ ── Конвеєр (pipe) і обробка тексту ──
// │  grep -i -v -c -n -r 'шаблон', cut -d' ' -f1, sort, sort -n, sort -rn, uniq (тільки СУСІДНІ дублі!),
// │  uniq -c, wc -l, head, tail, tr, sed 's/старе/нове/g', awk '{print $1}', xargs
// │  Класика: cut -d' ' -f1 access.log | sort | uniq -c | sort -rn | head -10
// │
// │ ── Мережа й віддалений доступ ──
// │  ssh user@host, scp file user@host:/path, curl -v URL, ping, ip a, ss -tulpn (хто слухає порти)
// │
// │ ── Змінні та скрипти ──
// │  export VAR=value, echo $PATH, #!/bin/bash, chmod +x, ./script.sh, $1 $2 — аргументи
// │
// │ ── Cron ── (розклад задач: crontab -e)
// │  хв  год  день_місяця  місяць  день_тижня   команда
// │  */15 9-17 * * 1-5  → кожні 15 хв з 9 до 17 у будні
// │
// │ 🐍 Python і JS тут поруч: os/subprocess, child_process. А Perl (є у вакансії) якраз і
// │    створювали для обробки текстів і логів, тобто для того, що в цьому блоці.
// └──────────────────────────────────────────────────────────────────────

// 1. КВІЗ: числа — масив з 9 ЧИСЕЛ
//   [0] номер сигналу SIGKILL   [1] SIGTERM   [2] SIGINT (Ctrl+C)
//   [3] дескриптор stdin   [4] stdout   [5] stderr
//   [6] код виходу «успіх»   [7] код виходу «команду не знайдено»
//   [8] chmod-число для rw-r--r--
function quizLinux() {
  return todo();
}

// 2. КВІЗ: яка команда (ОДНЕ слово — назва утиліти) — масив з 10 рядків
//   [0] показати, в якому каталозі я зараз          [1] змінити права файлу
//   [2] змінити власника файлу                      [3] шукати рядки за шаблоном у тексті
//   [4] шукати файли за іменем у дереві каталогів   [5] скільки місця вільно на дисках
//   [6] надіслати сигнал процесу                    [7] підключитись до віддаленого сервера
//   [8] скопіювати файл на віддалений сервер (через SSH)   [9] посортувати рядки
function quizCommands() {
  return todo();
}

// 3. modeToString(mode) — '755' → 'rwxr-xr-x'
//   modeToString('644') → 'rw-r--r--'    modeToString('700') → 'rwx------'
// 💡 кожна цифра — 3 біти: 4 (r), 2 (w), 1 (x). Перевірка біта: digit & 4
function modeToString(mode) {
  return todo();
}

// 4. stringToMode(str) — 'rwxr-x---' → '750'
// 💡 розбий на трійки, кожна трійка → число
function stringToMode(str) {
  return todo();
}

// 5. wc(text) — як `wc`: { lines, words, bytes }
//   lines — кількість символів '\n' (так рахує справжній wc!)
//   words — шматки, розділені пробілами/табами/переносами
//   bytes — довжина в БАЙТАХ UTF-8 (кирилиця — 2 байти на літеру)
//   wc('hello world\nbye\n') → { lines: 2, words: 3, bytes: 16 }
// 💡 split('\n'), trim + split(/\s+/), Buffer.byteLength(text) (або new TextEncoder())
function wc(text) {
  return todo();
}

// 6. grep(text, pattern, opts) — як `grep`. pattern — рядок (не регулярка), шукаємо входження.
//   opts: { i: ігнорувати регістр, v: інвертувати, c: повернути кількість, n: додати 'номер:' }
//   Повертає масив рядків (або число, якщо c). Порожній рядок у кінці тексту (після \n) не рахуй
//   grep('a\nb\nab\n', 'a')            → ['a', 'ab']
//   grep('a\nb\nab\n', 'a', { n: true }) → ['1:a', '3:ab']
//   grep('a\nb\nab\n', 'a', { v: true, c: true }) → 1
function grep(text, pattern, opts = {}) {
  return todo();
}

// 7. uniqC(lines) — як `uniq -c`: склеює тільки СУСІДНІ однакові рядки
//   uniqC(['a', 'a', 'b', 'a']) → [[2, 'a'], [1, 'b'], [1, 'a']]
// 💡 один прохід, порівнюй з попереднім
function uniqC(lines) {
  return todo();
}

// 8. topIps(log, n) — аналог `cut -d' ' -f1 log | sort | uniq -c | sort -rn | head -n`
//   log — рядки access-логу, IP — перше слово. Результат: [[кількість, ip], ...]
//   При однаковій кількості — ip за алфавітом (як рядки). Порожні рядки пропускати
// 💡 Map-лічильник → масив → sort з двома критеріями → slice
function topIps(log, n) {
  return todo();
}

// 9. resolvePath(cwd, target) — куди потрапиш після `cd target`, якщо зараз у cwd
//   resolvePath('/home/user', 'docs/../projects/./app') → '/home/user/projects/app'
//   resolvePath('/home/user', '/etc//nginx/')          → '/etc/nginx'
//   resolvePath('/home', '../../..')                    → '/'  (вище кореня не піти)
//   Результат: абсолютний, без '.', '..', подвійних і кінцевого '/' (крім самого кореня '/')
// 💡 стек частин: '..' → pop, '.' і '' → пропустити, інше → push. Абсолютний target починає з порожнього стека
function resolvePath(cwd, target) {
  return todo();
}

// 10. cronField(expr, min, max) — розгорнути ОДНЕ поле cron у відсортований масив чисел без повторів
//   cronField('*', 0, 4)       → [0, 1, 2, 3, 4]
//   cronField('*/15', 0, 59)   → [0, 15, 30, 45]
//   cronField('9-17/4', 0, 23) → [9, 13, 17]
//   cronField('1,3,5-6', 0, 7) → [1, 3, 5, 6]
//   Підтримати: '*', 'a', 'a-b', крок '/n' після '*' або 'a-b', список через кому з будь-яких цих частин
// 💡 split(',') → кожна частина: split('/') → діапазон (* = min-max) і крок. Set + sort
function cronField(expr, min, max) {
  return todo();
}

// ─────────────── ТЕСТИ (не чіпай і не підглядай у відповіді квізів) ───────────────
quiz('quizLinux', quizLinux, [
  ['SIGKILL', 9], ['SIGTERM', 15], ['SIGINT', 2], ['stdin', 0], ['stdout', 1], ['stderr', 2],
  ['успіх', 0], ['command not found', 127], ['rw-r--r--', 644],
]);
quiz('quizCommands', quizCommands, [
  ['де я', 'pwd'], ['права', 'chmod'], ['власник', 'chown'], ['шукати в тексті', 'grep'],
  ['шукати файли', 'find'], ['вільне місце', 'df'], ['сигнал процесу', 'kill'], ['віддалений сервер', 'ssh'],
  ['копія через SSH', 'scp'], ['сортувати', 'sort'],
]);
test('modeToString', [
  [() => modeToString('755'), 'rwxr-xr-x'],
  [() => modeToString('644'), 'rw-r--r--'],
  [() => modeToString('700'), 'rwx------'],
  [() => modeToString('000'), '---------'],
  [() => modeToString('421'), 'r---w---x'],
]);
test('stringToMode', [
  [() => stringToMode('rwxr-x---'), '750'],
  [() => stringToMode('rw-rw-r--'), '664'],
  [() => stringToMode('---------'), '000', 'нулі не губляться'],
  [() => stringToMode('rwxrwxrwx'), '777'],
]);
test('wc', [
  [() => wc('hello world\nbye\n'), { lines: 2, words: 3, bytes: 16 }],
  [() => wc(''), { lines: 0, words: 0, bytes: 0 }],
  [() => wc('no newline'), { lines: 0, words: 2, bytes: 10 }, 'без \\n у кінці — 0 рядків'],
  [() => wc('  many   spaces\t\there \n'), { lines: 1, words: 3, bytes: 23 }],
  [() => wc('привіт\n'), { lines: 1, words: 1, bytes: 13 }, 'кирилиця — 2 байти'],
]);
test('grep', [
  [() => grep('a\nb\nab\n', 'a'), ['a', 'ab']],
  [() => grep('a\nb\nab\n', 'a', { n: true }), ['1:a', '3:ab']],
  [() => grep('a\nb\nab\n', 'a', { v: true, c: true }), 1],
  [() => grep('Error x\nerror y\nok\n', 'ERROR', { i: true }), ['Error x', 'error y']],
  [() => grep('Error x\nerror y\nok\n', 'ERROR'), [], 'без i регістр важливий'],
  [() => grep('x.y\nxzy', '.'), ['x.y'], 'крапка — звичайний символ, не регулярка'],
  [() => grep('a\nb\nab\n', 'b', { v: true, n: true }), ['1:a']],
]);
test('uniqC', [
  [() => uniqC(['a', 'a', 'b', 'a']), [[2, 'a'], [1, 'b'], [1, 'a']]],
  [() => uniqC([]), []],
  [() => uniqC(['x', 'x', 'x']), [[3, 'x']]],
]);
const LOG = [
  '10.0.0.2 - - [06/Dec/2026:10:00:01] "GET / HTTP/1.1" 200',
  '10.0.0.1 - - [06/Dec/2026:10:00:02] "GET /a HTTP/1.1" 200',
  '10.0.0.3 - - [06/Dec/2026:10:00:03] "GET /b HTTP/1.1" 404',
  '10.0.0.2 - - [06/Dec/2026:10:00:04] "POST /c HTTP/1.1" 201',
  '',
  '10.0.0.1 - - [06/Dec/2026:10:00:05] "GET / HTTP/1.1" 200',
  '10.0.0.2 - - [06/Dec/2026:10:00:06] "GET / HTTP/1.1" 500',
  '192.168.0.9 - - [06/Dec/2026:10:00:07] "GET / HTTP/1.1" 200',
];
test('topIps', [
  [() => topIps(LOG, 2), [[3, '10.0.0.2'], [2, '10.0.0.1']]],
  [() => topIps(LOG, 10), [[3, '10.0.0.2'], [2, '10.0.0.1'], [1, '10.0.0.3'], [1, '192.168.0.9']], 'рівні — за алфавітом, n більше за кількість'],
  [() => topIps([], 3), []],
]);
test('resolvePath', [
  [() => resolvePath('/home/user', 'docs/../projects/./app'), '/home/user/projects/app'],
  [() => resolvePath('/home/user', '/etc//nginx/'), '/etc/nginx'],
  [() => resolvePath('/home', '../../..'), '/'],
  [() => resolvePath('/home/user', '.'), '/home/user'],
  [() => resolvePath('/', 'tmp'), '/tmp'],
  [() => resolvePath('/a/b', '..'), '/a'],
  [() => resolvePath('/a/b', '/'), '/'],
]);
test('cronField', [
  [() => cronField('*', 0, 4), [0, 1, 2, 3, 4]],
  [() => cronField('*/15', 0, 59), [0, 15, 30, 45]],
  [() => cronField('9-17/4', 0, 23), [9, 13, 17]],
  [() => cronField('1,3,5-6', 0, 7), [1, 3, 5, 6]],
  [() => cronField('5', 0, 59), [5]],
  [() => cronField('5,1,5,2-3', 0, 59), [1, 2, 3, 5], 'сортування й без повторів'],
  [() => cronField('*/10', 1, 31), [1, 11, 21, 31], 'крок рахується від min'],
  [() => cronField('10-20/3,*/30', 0, 59), [0, 10, 13, 16, 19, 30]],
]);

run('06 — Linux');
