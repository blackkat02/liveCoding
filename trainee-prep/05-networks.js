// ═══════════════════════════════════════════════════════════
// 📦 05 — КОМП'ЮТЕРНІ МЕРЕЖІ
// ❓ OSI / TCP-IP, TCP vs UDP, що відбувається, коли вводиш URL у браузері?
// ❓ ➕ IP-адреси, маски, CIDR, порти, HTTP, DNS, NAT. 📞 SIP і RTP (VoIP)
// Запуск: node 05-networks.js
// ═══════════════════════════════════════════════════════════
const { test, quiz, run, todo } = require('./_lib/tester');

// ┌───────────────────────────── 📖 ТЕОРІЯ ─────────────────────────────
// │ ── Моделі ──
// │  OSI (7 рівнів)           TCP/IP (4)        приклади
// │  7 Прикладний ┐
// │  6 Представлення├──────── Прикладний       HTTP, DNS, SSH, SIP, SMTP, FTP
// │  5 Сеансовий  ┘
// │  4 Транспортний ───────── Транспортний     TCP, UDP (тут з'являються ПОРТИ)
// │  3 Мережевий   ────────── Інтернет         IP, ICMP (ping) — маршрутизатор (router)
// │  2 Канальний  ┐
// │  1 Фізичний   ┴────────── Доступ до мережі Ethernet, Wi-Fi, MAC-адреси — комутатор (switch)
// │
// │ ── TCP vs UDP ──
// │  TCP: з'єднання (3-way handshake SYN → SYN-ACK → ACK), гарантована доставка,
// │       порядок, контроль перевантаження. Повільніше. HTTP(1.1/2), SSH, SMTP, БД.
// │  UDP: без з'єднання, без гарантій і порядку, зате швидко й без затримок.
// │       DNS-запити, DHCP, відео/голос (RTP), ігри. HTTP/3 (QUIC) теж працює поверх UDP.
// │  📞 Голос іде по UDP: краще втратити пакет, ніж чекати повтору, бо розмова «попливе».
// │
// │ ── IP і підмережі ──
// │  IPv4 — 32 біти, 4 октети 0–255. CIDR /24 = перші 24 біти — мережа, решта — хости.
// │  Маска /24 = 255.255.255.0. Адреса мережі = ip AND mask. Broadcast = мережа OR (NOT mask).
// │  Хостів у /24: 2^8 - 2 = 254 (мінус адреса мережі й broadcast).
// │  Приватні: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. Loopback: 127.0.0.1.
// │  NAT — багато приватних адрес виходять в інтернет через одну публічну.
// │  IPv6 — 128 біт, запис шістнадцятковий: 2001:db8::1.
// │
// │ ── Що відбувається, коли вводиш https://example.com ──
// │  1) DNS: ім'я → IP (кеш браузера/ОС → резолвер → root → .com → авторитетний сервер)
// │  2) TCP-з'єднання на порт 443 (handshake)
// │  3) TLS handshake: сертифікат, узгодження ключів → шифрований канал
// │  4) HTTP-запит GET / → відповідь 200 + HTML → браузер тягне CSS/JS/картинки
// │
// │ ── HTTP ──
// │  Методи: GET (читати), POST (створити), PUT (замінити), PATCH (змінити частину), DELETE.
// │  Ідемпотентні (повтор нічого не змінює): GET, PUT, DELETE. POST — НІ.
// │  Коди: 1xx інфо, 2xx успіх, 3xx перенаправлення, 4xx помилка клієнта, 5xx помилка сервера.
// │  Запит — це текст: стартовий рядок, заголовки, порожній рядок, тіло. Рядки розділяє \r\n.
// │  HTTP не зберігає стан (stateless) → cookies, токени.
// │
// │ ── 📞 VoIP (продукт PortaOne — софт для операторів зв'язку) ──
// │  SIP (порт 5060, зазвичай UDP) — СИГНАЛІЗАЦІЯ: INVITE (дзвоню), 180 Ringing, 200 OK,
// │      ACK, BYE (кладу трубку). За формою дуже схожий на HTTP: текстові заголовки, коди відповідей.
// │  RTP (UDP) — сам ГОЛОС. Кодеки: G.711, G.729, Opus.
// │  CDR (Call Detail Record) — запис про дзвінок: хто, кому, коли, скільки. З нього рахують білінг.
// │
// │ 🗣 Корисні команди: ping, traceroute, nslookup/dig, curl -v, ss -tulpn, ip a, tcpdump.
// └──────────────────────────────────────────────────────────────────────

// 1. КВІЗ: порти за замовчуванням — масив з 10 ЧИСЕЛ
//   [0] HTTP  [1] HTTPS  [2] SSH  [3] DNS  [4] SIP  [5] FTP (керування)  [6] SMTP
//   [7] PostgreSQL  [8] MySQL  [9] Redis
function quizPorts() {
  return todo();
}

// 2. КВІЗ: рівень моделі OSI (ЧИСЛО 1–7) — масив з 8 чисел
//   [0] IP  [1] TCP  [2] UDP  [3] HTTP  [4] Ethernet-кадр і MAC-адреса
//   [5] маршрутизатор (router)  [6] комутатор (switch)  [7] DNS
function quizOsi() {
  return todo();
}

// 3. КВІЗ: 'TCP' чи 'UDP' — що використовується ЗАЗВИЧАЙ (масив з 7 рядків)
//   [0] HTTP/1.1  [1] SSH  [2] RTP (голос)  [3] звичайний DNS-запит  [4] DHCP
//   [5] SMTP  [6] HTTP/3 (QUIC)
function quizTcpUdp() {
  return todo();
}

// 4. КВІЗ: HTTP-коди — масив з 10 ЧИСЕЛ
//   [0] Created  [1] No Content  [2] Moved Permanently  [3] Not Modified  [4] Bad Request
//   [5] Unauthorized (не залогінений)  [6] Forbidden (залогінений, але не можна)  [7] Not Found
//   [8] Too Many Requests  [9] Internal Server Error
function quizHttpCodes() {
  return todo();
}

// 5. isValidIPv4(str) — рівно 4 частини через крапку, кожна — ціле 0..255 з цифр,
//    без провідних нулів ('01' — ні, '0' — так), без пробілів і знаків
//   isValidIPv4('192.168.1.1') → true     isValidIPv4('256.1.1.1') → false
//   isValidIPv4('1.2.3') → false          isValidIPv4('01.2.3.4') → false
// 💡 split('.'), every, регулярка /^\d+$/ (Number('') → 0 і Number(' 1') → 1, тому не покладайся тільки на Number)
function isValidIPv4(str) {
  return todo();
}

// 6. ipToInt(ip) / intToIp(n) — IPv4 ↔ 32-бітне беззнакове число
//   ipToInt('192.168.1.1') → 3232235777     intToIp(3232235777) → '192.168.1.1'
//   ipToInt('255.255.255.255') → 4294967295 (не від'ємне!)
// 💡 (acc << 8) | октет, а в кінці >>> 0 (бітові операції в JS 32-бітні ЗІ ЗНАКОМ!)
//    Або без бітів: acc * 256 + октет.  Назад: (n >>> 24) & 255, (n >>> 16) & 255, ...
function ipToInt(ip) {
  return todo();
}
function intToIp(n) {
  return todo();
}

// 7. prefixToMask(prefix) — CIDR-префікс → маска
//   prefixToMask(24) → '255.255.255.0'    prefixToMask(20) → '255.255.240.0'
//   prefixToMask(0)  → '0.0.0.0'          prefixToMask(32) → '255.255.255.255'
// 💡 перші prefix бітів — одиниці. Обережно: у JS 1 << 32 === 1 (зсув береться за модулем 32)
function prefixToMask(prefix) {
  return todo();
}

// 8. inSubnet(ip, cidr) — чи належить адреса підмережі
//   inSubnet('192.168.1.77', '192.168.1.0/24') → true
//   inSubnet('192.168.2.1', '192.168.1.0/24')  → false
//   inSubnet('10.1.2.3', '10.0.0.0/8')         → true
// 💡 (ip & mask) === (net & mask). Використай свої ipToInt і prefixToMask. Пам'ятай про >>> 0
function inSubnet(ip, cidr) {
  return todo();
}

// 9. subnetInfo(cidr) — { network, broadcast, firstHost, lastHost, hosts }
//   subnetInfo('192.168.1.130/25') →
//   { network: '192.168.1.128', broadcast: '192.168.1.255',
//     firstHost: '192.168.1.129', lastHost: '192.168.1.254', hosts: 126 }
//   Розглядай тільки префікси від 8 до 30
// 💡 network = ip & mask; broadcast = network | (~mask); hosts = 2^(32 - prefix) - 2
function subnetInfo(cidr) {
  return todo();
}

// 10. parseHttpRequest(raw) — розібрати сирий HTTP-запит
//   'POST /api/calls?x=1 HTTP/1.1\r\nHost: api.example.com\r\nContent-Type: application/json\r\n\r\n{"to":"380"}'
//   → { method: 'POST', path: '/api/calls', query: { x: '1' }, version: 'HTTP/1.1',
//       headers: { host: 'api.example.com', 'content-type': 'application/json' }, body: '{"to":"380"}' }
//   Назви заголовків — у нижньому регістрі (HTTP-заголовки не чутливі до регістру).
//   Значення обрізати від пробілів. Значення може містити ':' (Host: localhost:3000).
//   Тіла немає → body: ''. Query немає → query: {}
// 💡 спершу розріж по першому '\r\n\r\n' (заголовки | тіло), потім по '\r\n';
//    indexOf(':') замість split(':')
function parseHttpRequest(raw) {
  return todo();
}

// 11. parseSipUri(uri) — 📞 розібрати SIP-адресу
//   'sip:380441234567@sip.operator.ua:5060;transport=udp'
//   → { scheme: 'sip', user: '380441234567', host: 'sip.operator.ua', port: 5060, params: { transport: 'udp' } }
//   Може бути 'sips:' (захищений). Порту немає → port: null. Параметрів немає → params: {}
//   user може бути відсутній: 'sip:sip.operator.ua' → user: null
//   Параметр без значення: ';lr' → { lr: true }
// 💡 зріж схему до ':', потім параметри по ';', потім user@host:port
function parseSipUri(uri) {
  return todo();
}

// ─────────────── ТЕСТИ (не чіпай і не підглядай у відповіді квізів) ───────────────
quiz('quizPorts', quizPorts, [
  ['HTTP', 80], ['HTTPS', 443], ['SSH', 22], ['DNS', 53], ['SIP', 5060],
  ['FTP', 21], ['SMTP', 25], ['PostgreSQL', 5432], ['MySQL', 3306], ['Redis', 6379],
]);
quiz('quizOsi', quizOsi, [
  ['IP', 3], ['TCP', 4], ['UDP', 4], ['HTTP', 7], ['Ethernet / MAC', 2],
  ['router', 3], ['switch', 2], ['DNS', 7],
]);
quiz('quizTcpUdp', quizTcpUdp, [
  ['HTTP/1.1', 'TCP'], ['SSH', 'TCP'], ['RTP', 'UDP'], ['DNS-запит', 'UDP'],
  ['DHCP', 'UDP'], ['SMTP', 'TCP'], ['HTTP/3', 'UDP'],
]);
quiz('quizHttpCodes', quizHttpCodes, [
  ['Created', 201], ['No Content', 204], ['Moved Permanently', 301], ['Not Modified', 304],
  ['Bad Request', 400], ['Unauthorized', 401], ['Forbidden', 403], ['Not Found', 404],
  ['Too Many Requests', 429], ['Internal Server Error', 500],
]);
test('isValidIPv4', [
  [() => isValidIPv4('192.168.1.1'), true],
  [() => isValidIPv4('0.0.0.0'), true],
  [() => isValidIPv4('255.255.255.255'), true],
  [() => isValidIPv4('256.1.1.1'), false],
  [() => isValidIPv4('1.2.3'), false],
  [() => isValidIPv4('1.2.3.4.5'), false],
  [() => isValidIPv4('01.2.3.4'), false, 'провідний нуль'],
  [() => isValidIPv4('1..3.4'), false, 'порожня частина'],
  [() => isValidIPv4('1.2.3.-4'), false],
  [() => isValidIPv4(' 1.2.3.4'), false, 'пробіл'],
  [() => isValidIPv4('1.2.3.4e0'), false],
  [() => isValidIPv4('a.b.c.d'), false],
]);
test('ipToInt / intToIp', [
  [() => ipToInt('192.168.1.1'), 3232235777],
  [() => ipToInt('0.0.0.0'), 0],
  [() => ipToInt('255.255.255.255'), 4294967295, 'не від\'ємне'],
  [() => ipToInt('10.0.0.1'), 167772161],
  [() => intToIp(3232235777), '192.168.1.1'],
  [() => intToIp(4294967295), '255.255.255.255'],
  [() => intToIp(0), '0.0.0.0'],
  [() => intToIp(ipToInt('172.16.254.3')), '172.16.254.3', 'туди й назад'],
]);
test('prefixToMask', [
  [() => prefixToMask(24), '255.255.255.0'],
  [() => prefixToMask(20), '255.255.240.0'],
  [() => prefixToMask(8), '255.0.0.0'],
  [() => prefixToMask(0), '0.0.0.0'],
  [() => prefixToMask(32), '255.255.255.255'],
  [() => prefixToMask(25), '255.255.255.128'],
]);
test('inSubnet', [
  [() => inSubnet('192.168.1.77', '192.168.1.0/24'), true],
  [() => inSubnet('192.168.2.1', '192.168.1.0/24'), false],
  [() => inSubnet('10.1.2.3', '10.0.0.0/8'), true],
  [() => inSubnet('172.31.255.255', '172.16.0.0/12'), true],
  [() => inSubnet('172.32.0.0', '172.16.0.0/12'), false],
  [() => inSubnet('200.1.1.1', '0.0.0.0/0'), true, '/0 — увесь інтернет'],
  [() => inSubnet('200.1.1.1', '200.1.1.1/32'), true],
  [() => inSubnet('200.1.1.2', '200.1.1.1/32'), false],
]);
test('subnetInfo', [
  [() => subnetInfo('192.168.1.130/25'), { network: '192.168.1.128', broadcast: '192.168.1.255', firstHost: '192.168.1.129', lastHost: '192.168.1.254', hosts: 126 }],
  [() => subnetInfo('10.0.0.0/8'), { network: '10.0.0.0', broadcast: '10.255.255.255', firstHost: '10.0.0.1', lastHost: '10.255.255.254', hosts: 16777214 }],
  [() => subnetInfo('172.16.5.4/30'), { network: '172.16.5.4', broadcast: '172.16.5.7', firstHost: '172.16.5.5', lastHost: '172.16.5.6', hosts: 2 }],
  [() => subnetInfo('192.168.200.1/20'), { network: '192.168.192.0', broadcast: '192.168.207.255', firstHost: '192.168.192.1', lastHost: '192.168.207.254', hosts: 4094 }],
]);
test('parseHttpRequest', [
  [() => parseHttpRequest('POST /api/calls?x=1 HTTP/1.1\r\nHost: api.example.com\r\nContent-Type: application/json\r\n\r\n{"to":"380"}'),
    { method: 'POST', path: '/api/calls', query: { x: '1' }, version: 'HTTP/1.1', headers: { host: 'api.example.com', 'content-type': 'application/json' }, body: '{"to":"380"}' }],
  [() => parseHttpRequest('GET / HTTP/1.1\r\nHost: localhost:3000\r\n\r\n'),
    { method: 'GET', path: '/', query: {}, version: 'HTTP/1.1', headers: { host: 'localhost:3000' }, body: '' }, 'двокрапка в значенні'],
  [() => parseHttpRequest('GET /s?q=a%20b&page=2 HTTP/1.1\r\nX-Trace:   abc  \r\n\r\n').query, { q: 'a b', page: '2' }, 'query декодується'],
  [() => parseHttpRequest('GET /x HTTP/1.1\r\nX-Trace:   abc  \r\n\r\n').headers, { 'x-trace': 'abc' }, 'пробіли обрізаються'],
  [() => parseHttpRequest('POST /m HTTP/1.1\r\nA: 1\r\n\r\nline1\r\n\r\nline2').body, 'line1\r\n\r\nline2', 'тіло може містити порожні рядки'],
]);
test('parseSipUri', [
  [() => parseSipUri('sip:380441234567@sip.operator.ua:5060;transport=udp'), { scheme: 'sip', user: '380441234567', host: 'sip.operator.ua', port: 5060, params: { transport: 'udp' } }],
  [() => parseSipUri('sips:alice@example.com'), { scheme: 'sips', user: 'alice', host: 'example.com', port: null, params: {} }],
  [() => parseSipUri('sip:sip.operator.ua'), { scheme: 'sip', user: null, host: 'sip.operator.ua', port: null, params: {} }, 'без user'],
  [() => parseSipUri('sip:proxy.example.com:5070;lr;transport=tcp'), { scheme: 'sip', user: null, host: 'proxy.example.com', port: 5070, params: { lr: true, transport: 'tcp' } }, 'параметр без значення'],
]);

run('05 — Мережі');
