// SQL-хелпер для 04-sql.js. Чіпати не треба.
// Node 22.12 має вбудований SQLite, але за прапорцем --experimental-sqlite.
// Якщо модуля немає — файл блоку сам перезапускається з цим прапорцем.
const { spawnSync } = require('node:child_process');

let sqlite;
try {
  sqlite = require('node:sqlite');
} catch {
  const r = spawnSync(
    process.execPath,
    ['--experimental-sqlite', '--no-warnings', require.main.filename, ...process.argv.slice(2)],
    { stdio: 'inherit' },
  );
  process.exit(r.status ?? 1);
}

/** Нова БД у пам'яті з таблицями і даними (кожен тест — свіжа копія) */
function makeDb(schemaAndData) {
  const db = new sqlite.DatabaseSync(':memory:');
  db.exec(schemaAndData);
  return db;
}

/** Виконати SELECT і повернути звичайні об'єкти (SQLite дає об'єкти без прототипу) */
function rows(db, sql) {
  return db.prepare(sql).all().map((r) => ({ ...r }));
}

module.exports = { makeDb, rows };
