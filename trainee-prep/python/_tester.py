# Міні-тестер для Python. Чіпати не треба — просто запускай: python 01_python.py
# Запуск однієї задачі: python 01_python.py 3
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')  # емодзі в консолі Windows


class Todo(Exception):
    pass


def todo():
    """Заглушка: видали `return todo()` і напиши своє рішення"""
    raise Todo()


_tasks = []


def test(name, cases):
    """cases: [(вираз-рядок, очікуване), ...]. Вираз обчислюється в просторі імен файлу задач.
    Порівняння строге: значення рівні І типи однакові (True != 1, 2.0 != 2)."""
    scope = sys._getframe(1).f_globals
    _tasks.append((name, cases, scope))


def ex(code):
    """Виконати шматок коду й повернути змінну r (для задач «передбач» з присвоєннями)"""
    env = {}
    exec(code, env)
    return env['r']


def _same(a, b):
    if type(a) is not type(b):
        return False
    if isinstance(a, (list, tuple)):
        return len(a) == len(b) and all(_same(x, y) for x, y in zip(a, b))
    if isinstance(a, dict):
        return a.keys() == b.keys() and all(_same(a[k], b[k]) for k in a)
    return a == b


def run(title):
    only = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].isdigit() else None
    summary_only = os.environ.get('SUMMARY_ONLY') == '1'
    passed = todos = 0
    lines = []
    for num, (name, cases, scope) in enumerate(_tasks, 1):
        if only and only != num:
            continue
        head = f'{num:>2}. {name}'
        fails, is_todo = [], False
        for expr, expected in cases:
            try:
                actual = eval(expr, scope)
                if not _same(actual, expected):
                    fails.append(f'     ▸ {expr}\n         очікувалось: {expected!r}\n         отримано:    {actual!r}')
            except Todo:
                is_todo = True
                break
            except Exception as e:  # noqa: BLE001
                fails.append(f'     ▸ {expr}\n         💥 {type(e).__name__}: {e}')
        if is_todo:
            todos += 1
            lines.append(f'⏳ {head}  — ще не зроблено')
        elif not fails:
            passed += 1
            lines.append(f'✅ {head}')
        else:
            lines.append(f'❌ {head}')
            lines.extend(fails)
    total = 1 if only else len(_tasks)
    bar = '█' * passed + '░' * max(total - passed, 0)
    summary = f'{title:<31} {bar} {passed}/{total}'
    if summary_only:
        print(summary)
        return
    print(f'\n📦 {title}\n')
    print('\n'.join(lines))
    print(f'\n{summary}' + (f'   (⏳ не почато: {todos})' if todos else '') + '\n')
