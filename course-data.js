window.PYTHON_COURSE = [
  {
    id: "welcome",
    module: "Введение",
    title: "Первый шаг в Python",
    description: "Установка, первый код и базовое представление о том, как работает Python.",
    duration: "7 мин",
    tip: "Не просто читай код — запускай примеры и меняй их.",
    sections: [
      { type: "p", text: "Python — высокоуровневый язык программирования, который ценят за понятный синтаксис и большую экосистему. На нём пишут веб-сервисы, автоматизируют задачи, анализируют данные и создают игры." },
      { type: "h", text: "Установка и первый запуск" },
      { type: "p", text: "Установи Python 3 с официального сайта и добавь интерпретатор в PATH. Затем открой терминал и проверь версию. Код можно сохранить в файле с расширением .py и запустить командой python script.py." },
      { type: "code", code: "python --version\n# или: python3 --version\n\nprint(\"Привет, Python!\")" },
      { type: "h", text: "Как читать код" },
      { type: "p", text: "Интерпретатор выполняет инструкции последовательно. Функция print выводит значение на экран, а символ # начинается комментарий, который не выполняется." },
      { type: "ul", items: ["Отступы показывают вложенность блока кода.", "Имена переменных чувствительны к регистру.", "Файлы с кодом обычно имеют расширение .py."] },
      { type: "note", text: "В курсе используются примеры для Python 3.10 и выше." }
    ],
    quiz: [
      {
        type: "choice",
        question: "Что сделает команда print(\"Привет\")?",
        options: ["Выведет текст на экран", "Создаст файл с именем Привет", "Остановит программу"],
        answer: 0,
        explanation: "print отображает переданное значение в стандартном выводе."
      },
      {
        type: "text",
        question: "Как называется функция для вывода текста на экран?",
        placeholder: "Введи имя функции",
        answers: ["print"],
        explanation: "Функция print выводит значения в консоль."
      }
    ]
  },
  {
    id: "basics",
    module: "Основы",
    title: "Переменные и типы данных",
    description: "Храним значения, понимаем типы и безопасно преобразуем данные.",
    duration: "9 мин",
    tip: "Наведи курсор на переменную в редакторе — многие редакторы показывают его тип.",
    sections: [
      { type: "p", text: "Переменная — это имя, которому присваивается значение. В Python не нужно заранее объявлять тип: интерпретатор определяет его во время выполнения программы." },
      { type: "code", code: "name = \"Аня\"\nage = 20\nheight = 1.65\nis_student = True\n\nprint(name, age, height, is_student)" },
      { type: "h", text: "Основные типы данных" },
      { type: "ul", items: ["int — целые числа: 42, -7.", "float — числа с плавающей точкой: 3.14.", "str — строки: \"Привет\".", "bool — логические значения: True или False.", "None — отсутствие значения."] },
      { type: "code", code: "age = 20\nprint(type(age))       # <class 'int'>\nprint(int(\"42\"))      # 42\nprint(str(42))         # '42'\nprint(float(\"3.5\"))   # 3.5" },
      { type: "note", text: "Преобразование str в int работает, если строка содержит корректное число. Иначе возникнет ValueError." }
    ],
    quiz: [
      {
        type: "choice",
        question: "Какой тип у значения 3.14?",
        options: ["int", "float", "str", "bool"],
        answer: 1,
        explanation: "Дробные числа в Python представляются типом float."
      },
      {
        type: "text",
        question: "Какая встроенная функция возвращает тип объекта?",
        placeholder: "Например: name()",
        answers: ["type"],
        explanation: "Функция type(obj) возвращает тип объекта."
      }
    ]
  },
  {
    id: "conditions",
    module: "Основы",
    title: "Операторы и условия",
    description: "Сравниваем значения, объединяем условия и управляем выполнением кода.",
    duration: "10 мин",
    tip: "Для проверки равенства используй ==, а для присваивания — =.",
    sections: [
      { type: "p", text: "Операторы позволяют складывать числа, сравнивать значения и соединять логические выражения. Результат сравнения — логическое значение True или False." },
      { type: "code", code: "a = 10\nb = 3\n\nprint(a + b)   # 13\nprint(a // b)  # 3 — целочисленное деление\nprint(a % b)   # 1 — остаток от деления\nprint(a ** b)  # 1000 — возведение в степень" },
      { type: "h", text: "Условный оператор if" },
      { type: "code", code: "age = 17\n\nif age >= 18:\n    print(\"Можно голосовать\")\nelif age >= 14:\n    print(\"Подросток\")\nelse:\n    print(\"Ребёнок\")" },
      { type: "p", text: "Условия проверяются сверху вниз. Выполняется первый подходящий блок, после чего остальные ветки пропускаются." },
      { type: "ul", items: ["and — оба условия должны быть истинными.", "or — достаточно хотя бы одного истинного условия.", "not — меняет логическое значение на противоположное."] },
      { type: "note", text: "Используй отступы в 4 пробела. Смешивание табов и пробелов может вызвать IndentationError." }
    ],
    quiz: [
      {
        type: "choice",
        question: "Что делает оператор //?",
        options: ["Делит и возвращает остаток", "Выполняет целочисленное деление", "Возводит в степень", "Сравнивает числа"],
        answer: 1,
        explanation: "Оператор // делит числа и отбрасывает дробную часть результата."
      },
      {
        type: "text",
        question: "Какое ключевое слово начинает условный блок?",
        placeholder: "Одно слово",
        answers: ["if"],
        explanation: "Условие начинается с ключевого слова if."
      }
    ]
  },
  {
    id: "loops",
    module: "Основы",
    title: "Циклы и итерации",
    description: "Повторяем действия с for и while, работаем с диапазонами.",
    duration: "11 мин",
    tip: "Перед циклом подумай, когда он должен закончиться, чтобы избежать бесконечного повторения.",
    sections: [
      { type: "p", text: "Цикл for перебирает элементы последовательности. Цикл while повторяет блок, пока условие остаётся истинным." },
      { type: "code", code: "total = 0\n\nfor number in range(1, 6):\n    total += number\n\nprint(total)  # 15" },
      { type: "h", text: "Цикл while" },
      { type: "code", code: "count = 0\n\nwhile count < 3:\n    print(count)\n    count += 1\n\nprint(\"Готово\")" },
      { type: "ul", items: ["range(3) создаёт числа 0, 1, 2.", "break досрочно завершает цикл.", "continue переходит к следующей итерации.", "for перебирает коллекцию, а while проверяет условие."] },
      { type: "note", text: "Не изменяй элементы списка во время обычной итерации по нему — проще создать новый список." }
    ],
    quiz: [
      {
        type: "choice",
        question: "Какие числа содержит range(4)?",
        options: ["1, 2, 3, 4", "0, 1, 2, 3", "0, 1, 2, 3, 4", "1, 2, 3"],
        answer: 1,
        explanation: "range начинается с нуля и не включает верхнюю границу."
      },
      {
        type: "text",
        question: "Какое ключевое слово досрочно завершает цикл?",
        placeholder: "Одно слово",
        answers: ["break"],
        explanation: "break немедленно завершает ближайший цикл."
      }
    ]
  },
  {
    id: "functions",
    module: "Функции",
    title: "Функции",
    description: "Создаём переиспользуемый код с параметрами и возвращаемыми значениями.",
    duration: "12 мин",
    tip: "Хорошая функция делает одну понятную задачу и имеет осмысленное имя.",
    sections: [
      { type: "p", text: "Функция объединяет инструкции под одним именем. Она объявляется через def, может принимать параметры и возвращать результат через return." },
      { type: "code", code: "def greet(name):\n    return f\"Привет, {name}!\"\n\nmessage = greet(\"Аня\")\nprint(message)  # Привет, Аня!" },
      { type: "h", text: "Параметры по умолчанию" },
      { type: "code", code: "def power(base, exponent=2):\n    return base ** exponent\n\nprint(power(5))     # 25\nprint(power(5, 3))  # 125" },
      { type: "p", text: "Если return не указан, функция возвращает None. Переменные, созданные внутри функции, обычно доступны только внутри неё." },
      { type: "note", text: "print показывает значение на экране, а return передаёт его обратно вызывающему коду." }
    ],
    quiz: [
      {
        type: "choice",
        question: "Что делает ключевое слово return?",
        options: ["Выводит текст", "Возвращает результат из функции", "Создаёт цикл", "Останавливает интерпретатор"],
        answer: 1,
        explanation: "return завершает функцию и возвращает указанное значение."
      },
      {
        type: "text",
        question: "Какое ключевое слово объявляет функцию?",
        placeholder: "Одно слово",
        answers: ["def"],
        explanation: "Функция объявляется ключевым словом def."
      }
    ]
  },
  {
    id: "collections",
    module: "Структуры данных",
    title: "Списки, словари и множества",
    description: "Выбираем подходящую структуру для хранения и обработки данных.",
    duration: "14 мин",
    tip: "Список — для последовательности, словарь — для пары ключ-значение, множество — для уникальных значений.",
    sections: [
      { type: "p", text: "Python предоставляет несколько встроенных коллекций. Они отличаются порядком элементов, изменяемостью и способом доступа." },
      { type: "code", code: "fruits = [\"apple\", \"pear\"]       # список\nperson = {\"name\": \"Аня\", \"age\": 20}  # словарь\nunique = {1, 2, 3}                  # множество\npoint = (10, 20)                    # кортеж" },
      { type: "h", text: "Работа с коллекциями" },
      { type: "code", code: "fruits.append(\"plum\")\nprint(fruits[0])          # apple\nprint(person[\"name\"])     # Аня\nprint(len(fruits))        # 3\n\nunique.add(4)\nunique.discard(1)" },
      { type: "ul", items: ["list — упорядоченная изменяемая последовательность.", "tuple — упорядоченная неизменяемая последовательность.", "dict — пары ключ-значение с быстрым доступом по ключу.", "set — уникальные элементы без гарантированного порядка."] },
      { type: "note", text: "Для перебора словаря используй person.items(), чтобы получить пары ключ и значение." }
    ],
    quiz: [
      {
        type: "choice",
        question: "Что вернёт выражение person[\"name\"], если person = {\"name\": \"Аня\"}?",
        options: ["Аня", "name", "Ошибка", "None"],
        answer: 0,
        explanation: "Обращение по ключу возвращает связанное с ним значение."
      },
      {
        type: "multi",
        question: "Какие коллекции позволяют изменять элементы после создания?",
        options: ["list", "tuple", "dict", "set"],
        answers: [0, 2, 3],
        explanation: "list, dict и set изменяемы; tuple — нет."
      }
    ]
  },
  {
    id: "modules",
    module: "Экосистема",
    title: "Модули и пакеты",
    description: "Подключаем стандартные библиотеки и устанавливаем внешние пакеты.",
    duration: "10 мин",
    tip: "Используй виртуальное окружение для каждого проекта, чтобы не смешивать зависимости.",
    sections: [
      { type: "p", text: "Модуль — это Python-файл с функциями и переменными. Стандартная библиотека уже установлена вместе с Python, а внешние пакеты можно добавить через pip." },
      { type: "code", code: "import math\nimport random\n\nprint(math.sqrt(16))          # 4.0\nprint(random.randint(1, 6))  # случайное целое число" },
      { type: "h", text: "Импорт конкретных объектов" },
      { type: "code", code: "from math import sqrt\n\nprint(sqrt(25))  # 5.0" },
      { type: "p", text: "Пакет — это каталог с модулями. Для установки внешнего пакета в терминале выполняется команда pip install, желательно внутри виртуального окружения." },
      { type: "code", code: "python -m venv .venv\n# Активируй .venv в своём терминале\npython -m pip install requests" },
      { type: "note", text: "Не называй собственный файл math.py или random.py — он может скрыть стандартный модуль." }
    ],
    quiz: [
      {
        type: "choice",
        question: "Как вычислить квадратный корень из 16 с помощью стандартной библиотеки?",
        options: ["math.sqrt(16)", "sqrt.math(16)", "math.root(16)", "import sqrt(16)"],
        answer: 0,
        explanation: "В модуле math функция sqrt вычисляет квадратный корень."
      },
      {
        type: "text",
        question: "Какой инструмент используется для установки пакетов Python?",
        placeholder: "Короткое имя",
        answers: ["pip", "python -m pip"],
        explanation: "Пакеты устанавливаются через pip, например python -m pip install requests."
      }
    ]
  },
  {
    id: "errors",
    module: "Надёжный код",
    title: "Ошибки и исключения",
    description: "Обрабатываем некорректные данные и не даём программе неожиданно завершиться.",
    duration: "12 мин",
    tip: "Перехватывай конкретные исключения, а не весь код подряд.",
    sections: [
      { type: "p", text: "Исключение — это ошибка, которая возникает во время выполнения. Блок try позволяет перехватить её и решить, что делать дальше." },
      { type: "code", code: "try:\n    number = int(\"abc\")\nexcept ValueError:\n    print(\"Введите число\")\nelse:\n    print(number)\nfinally:\n    print(\"Завершено\")" },
      { type: "h", text: "Собственные ошибки" },
      { type: "code", code: "def divide(a, b):\n    if b == 0:\n        raise ValueError(\"Делитель не может быть нулём\")\n    return a / b" },
      { type: "ul", items: ["except ValueError обрабатывает ошибку преобразования строки в число.", "else выполняется, если в try не было исключения.", "finally выполняется в любом случае.", "raise позволяет явно вызвать исключение."] },
      { type: "note", text: "Пустой except без указания типа скрывает слишком много ошибок. Указывай конкретный класс исключения." }
    ],
    quiz: [
      {
        type: "choice",
        question: "Какой блок перехватывает исключение ValueError?",
        options: ["except ValueError", "catch ValueError", "handle ValueError", "try ValueError"],
        answer: 0,
        explanation: "В Python исключения обрабатываются через except."
      },
      {
        type: "text",
        question: "Какое ключевое слово начинает блок обработки исключения?",
        placeholder: "Одно слово",
        answers: ["except"],
        explanation: "Блок обработки начинается с except."
      }
    ]
  },
  {
    id: "files",
    module: "Данные",
    title: "Файлы и JSON",
    description: "Сохраняем текст и структурированные данные между запусками программы.",
    duration: "14 мин",
    tip: "Всегда используй кодировку utf-8 для текстовых файлов с кириллицей.",
    sections: [
      { type: "p", text: "Для работы с файлом используется open. Контекстный менеджер with автоматически закрывает файл после выхода из блока." },
      { type: "code", code: "with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Первая задача\")\n\nwith open(\"notes.txt\", encoding=\"utf-8\") as file:\n    print(file.read())" },
      { type: "h", text: "Сериализация в JSON" },
      { type: "p", text: "JSON удобен для сохранения словарей, списков и обмена данными между программами. Модуль json преобразует объекты Python в текст и обратно." },
      { type: "code", code: "import json\n\ndata = {\"name\": \"Аня\", \"age\": 20}\n\nwith open(\"user.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump(data, file, ensure_ascii=False)\n\nwith open(\"user.json\", encoding=\"utf-8\") as file:\n    loaded = json.load(file)\n\nprint(loaded[\"name\"])  # Аня" },
      { type: "note", text: "Режим \"w\" перезаписывает файл. Для добавления текста без удаления старого содержимого используй \"a\"." }
    ],
    quiz: [
      {
        type: "choice",
        question: "Зачем нужен менеджер with при работе с файлом?",
        options: ["Он автоматически закрывает файл", "Он увеличивает скорость чтения", "Он преобразует файл в JSON", "Он создаёт копию файла"],
        answer: 0,
        explanation: "with вызывает необходимую очистку и закрывает файл даже при ошибке."
      },
      {
        type: "text",
        question: "Назови формат для обмена структурированными данными, который поддерживает модуль json.",
        placeholder: "Три буквы",
        answers: ["json"],
        explanation: "JSON — текстовый формат для обмена структурированными данными."
      }
    ]
  },
  {
    id: "oop",
    module: "Объекты",
    title: "Классы и объекты",
    description: "Объединяем данные и поведение в классах и создаём объекты.",
    duration: "15 мин",
    tip: "Класс — чертёж, объект — конкретный экземпляр этого чертежа.",
    sections: [
      { type: "p", text: "Класс описывает состояние и поведение объектов. Объект создаётся на основе класса и хранит собственные значения атрибутов." },
      { type: "code", code: "class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def greet(self):\n        return f\"Привет, я {self.name}\"\n\nperson = Person(\"Аня\", 20)\nprint(person.greet())  # Привет, я Аня" },
      { type: "h", text: "Зачем нужен self" },
      { type: "p", text: "self ссылается на конкретный объект, для которого вызван метод. Метод __init__ инициализирует новый объект после его создания." },
      { type: "ul", items: ["Атрибут — переменная, принадлежащая объекту.", "Метод — функция, определённая внутри класса.", "Наследование позволяет классу использовать возможности родительского класса.", "Инкапсуляция помогает скрыть детали внутренней реализации."] },
      { type: "note", text: "Для простых данных можно также использовать dataclasses.dataclass — он уменьшает шаблонный код." }
    ],
    quiz: [
      {
        type: "choice",
        question: "Что представляет собой self в методе класса?",
        options: ["Конкретный объект", "Название модуля", "Тип данных", "Новый класс"],
        answer: 0,
        explanation: "self указывает на экземпляр класса, для которого вызван метод."
      },
      {
        type: "text",
        question: "Какое ключевое слово создаёт класс?",
        placeholder: "Одно слово",
        answers: ["class"],
        explanation: "Класс объявляется ключевым словом class."
      }
    ]
  },
  {
    id: "quality",
    module: "Качество кода",
    title: "Тестирование и чистый код",
    description: "Делаем код понятным, типизируем его и проверяем автоматически.",
    duration: "13 мин",
    tip: "Тест должен проверять одно поведение и иметь название, которое объясняет ожидание.",
    sections: [
      { type: "p", text: "Чистый код легче читать и изменять. Используй осмысленные имена, короткие функции, единый стиль и аннотации типов." },
      { type: "code", code: "def add(a: int, b: int) -> int:\n    \"\"\"Складывает два числа.\"\"\"\n    return a + b" },
      { type: "h", text: "Автоматические тесты" },
      { type: "p", text: "pytest — популярный инструмент для тестирования. Функция теста начинается с test_, а assert проверяет ожидаемый результат." },
      { type: "code", code: "def test_add():\n    assert add(2, 3) == 5\n    assert add(-1, 1) == 0\n\n# Запуск из терминала:\n# python -m pytest" },
      { type: "ul", items: ["PEP 8 — соглашения о стиле кода Python.", "Type hints помогают находить ошибки ещё до запуска.", "Docstring документирует назначение функции.", "Тесты защищают код от регрессий при изменениях."] },
      { type: "note", text: "Для изоляции зависимостей проекта используй venv и зафиксируй версии пакетов в requirements.txt." }
    ],
    quiz: [
      {
        type: "choice",
        question: "Какой инструмент чаще всего используют для запуска pytest-тестов?",
        options: ["python -m pytest", "python -m compile", "python -m json", "python -m pip"],
        answer: 0,
        explanation: "Тесты pytest запускаются командой python -m pytest."
      },
      {
        type: "text",
        question: "Как называется инструмент для автоматических тестов, упомянутый в уроке?",
        placeholder: "Название инструмента",
        answers: ["pytest"],
        explanation: "pytest автоматически находит и запускает тесты."
      }
    ]
  },
  {
    id: "async",
    module: "Современный Python",
    title: "Асинхронность и типизация",
    description: "Работаем с I/O-задачами и делаем сигнатуры функций понятнее.",
    duration: "15 мин",
    tip: "asyncio полезен для ожидания сетевых и файловых операций, но не ускоряет расчёты процессора.",
    sections: [
      { type: "p", text: "Асинхронный код позволяет программе ожидать внешние операции, не блокируя весь поток. Он особенно полезен для сетевых запросов и других I/O-задач." },
      { type: "code", code: "import asyncio\n\nasync def fetch_data():\n    await asyncio.sleep(1)\n    return \"данные\"\n\nasync def main():\n    result = await fetch_data()\n    print(result)\n\nasyncio.run(main())" },
      { type: "h", text: "Аннотации типов" },
      { type: "p", text: "Типизация делает контракт функции явным. Для необязательного значения можно использовать Optional или объединение типов через |." },
      { type: "code", code: "from typing import Optional\n\ndef find_user(user_id: int) -> Optional[dict]:\n    # Здесь может быть поиск пользователя\n    return None" },
      { type: "ul", items: ["async def объявляет асинхронную функцию.", "await приостанавливает выполнение корутины до завершения операции.", "asyncio.run запускает асинхронную программу.", "Типизация не заменяет тесты, но улучшает читаемость кода."] },
      { type: "note", text: "Для задач, ограниченных процессором, обычно эффективнее multiprocessing или оптимизация алгоритма." }
    ],
    quiz: [
      {
        type: "choice",
        question: "Что делает ключевое слово await?",
        options: ["Ожидает результат асинхронной операции", "Создаёт класс", "Запускает тест", "Закрывает файл"],
        answer: 0,
        explanation: "await ожидает завершения асинхронной операции в корутине."
      },
      {
        type: "text",
        question: "Какой стандартный модуль используется для запуска asyncio-программы?",
        placeholder: "Название модуля",
        answers: ["asyncio"],
        explanation: "Функция asyncio.run запускает главную корутину."
      }
    ]
  },
  {
    id: "project",
    module: "Финальный проект",
    title: "Собери консольный менеджер задач",
    description: "Применяем функции, коллекции, файлы и обработку ошибок в одном проекте.",
    duration: "20 мин",
    tip: "Разбей проект на маленькие функции: добавление, вывод, сохранение и загрузка.",
    sections: [
      { type: "p", text: "Финальная практика — консольный менеджер задач. Пользователь может добавлять задачи, показывать список и отмечать их выполненными. Данные сохраняются в JSON." },
      { type: "code", code: "tasks = []\n\ndef add_task(title):\n    tasks.append({\"title\": title, \"done\": False})\n\ndef show_tasks():\n    for index, task in enumerate(tasks, start=1):\n        status = \"✓\" if task[\"done\"] else \"○\"\n        print(f\"{index}. {status} {task['title']}\")" },
      { type: "h", text: "План реализации" },
      { type: "ul", items: ["Создай функцию add_task(title).", "Выведи задачи с номерами через enumerate.", "Сохраняй список словарей в tasks.json.", "Загружай данные с обработкой FileNotFoundError и json.JSONDecodeError.", "Добавь тесты для добавления и отметки задачи."] },
      { type: "code", code: "if __name__ == \"__main__\":\n    add_task(\"Изучить Python\")\n    show_tasks()" },
      { type: "note", text: "После проекта продолжи с веб-фреймворка, работы с API, анализа данных или создания собственного пакета." }
    ],
    quiz: [
      {
        type: "choice",
        question: "Какая структура лучше всего подходит для списка задач с полями title и done?",
        options: ["Список словарей", "Одно целое число", "Только строка", "Функция без данных"],
        answer: 0,
        explanation: "Список словарей позволяет хранить несколько задач с именованными полями."
      },
      {
        type: "text",
        question: "Какое расширение имеет файл с Python-кодом?",
        placeholder: "Например: .txt",
        answers: [".py", "py"],
        explanation: "Python-скрипты обычно сохраняют с расширением .py."
      }
    ]
  }
];

// Небольшие помощники делают расширенный курс читаемым и одинаково
// экспортируемым в JSON для нативного Android-приложения.
const pyChoice = (question, options, answer, explanation) => ({
  type: "choice", question, options, answer, explanation
});
const pyText = (question, answers, explanation, placeholder = "Введи ответ") => ({
  type: "text", question, placeholder, answers, explanation
});
const pyMulti = (question, options, answers, explanation) => ({
  type: "multi", question, options, answers, explanation
});
const pyP = (text) => ({ type: "p", text });
const pyH = (text) => ({ type: "h", text });
const pyCode = (code) => ({ type: "code", code });
const pyUl = (items) => ({ type: "ul", items });
const pyNote = (text) => ({ type: "note", text });

const extraSections = {
  welcome: [
    pyH("Запускаем собственный скрипт"),
    pyCode(`name = "Аня"\nprint(f"Привет, {name}!")\n\n# Измени имя и запусти файл ещё раз`),
    pyNote("Сохрани пример в hello.py и выполни python hello.py в терминале.")
  ],
  basics: [
    pyH("Преобразование типов на практике"),
    pyCode(`price = "19.90"\nquantity = 3\ntotal = float(price) * quantity\nprint(f"Итого: {total:.2f}")`),
    pyUl(["float(\"19.90\") превращает строку в число.", "f-строка аккуратно форматирует результат.", "Не забывай про возможный ValueError."])
  ],
  conditions: [
    pyH("Пример с несколькими ветками"),
    pyCode(`score = 85\n\nif score >= 90:\n    print("Отлично")\nelif score >= 70:\n    print("Хорошо")\nelse:\n    print("Попробуй ещё раз")`),
    pyNote("Проверяй условия от более строгого к более общему.")
  ],
  loops: [
    pyH("Цикл с диапазоном"),
    pyCode(`for number in range(1, 6):\n    if number % 2 == 0:\n        print(f"{number} — чётное")\n    else:\n        print(f"{number} — нечётное")`),
    pyCode(`words = ["Python", "code", "fun"]\nfor word in words:\n    print(word.upper())`)
  ],
  functions: [
    pyH("Функция с параметрами"),
    pyCode(`def rectangle_area(width, height):\n    return width * height\n\nprint(rectangle_area(4, 3))  # 12`),
    pyNote("return завершает функцию и возвращает значение вызывающему коду.")
  ],
  collections: [
    pyH("Словарь в действии"),
    pyCode(`user = {"name": "Аня", "age": 20}\nuser["city"] = "Москва"\nprint(user.get("city", "Неизвестно"))\nprint(user.keys())`),
    pyCode(`fruits = ["яблоко", "груша"]\nfruits.append("слива")\nprint(fruits[0])  # яблоко`)
  ],
  modules: [
    pyH("Используем стандартную библиотеку"),
    pyCode(`import math\n\nprint(math.sqrt(81))  # 9.0\nprint(math.pi)`),
    pyNote("from math import sqrt позволяет вызывать sqrt без префикса math.")
  ],
  errors: [
    pyH("Обрабатываем конкретную ошибку"),
    pyCode(`try:\n    age = int(input("Возраст: "))\nexcept ValueError:\n    print("Нужно ввести целое число")`),
    pyUl(["ValueError — значение имеет неверный формат.", "TypeError — операция применена к неподходящему типу.", "KeyError — ключа нет в словаре."])
  ],
  files: [
    pyH("Читаем и сохраняем JSON"),
    pyCode(`import json\n\ndata = {"name": "Аня", "skills": ["Python"]}\nwith open("user.json", "w", encoding="utf-8") as file:\n    json.dump(data, file, ensure_ascii=False)\n\nwith open("user.json", encoding="utf-8") as file:\n    loaded = json.load(file)`),
    pyNote("with закрывает файл автоматически, даже если возникнет ошибка.")
  ],
  oop: [
    pyH("Класс с конструктором"),
    pyCode(`class Student:\n    def __init__(self, name):\n        self.name = name\n        self.grades = []\n\n    def add_grade(self, grade):\n        self.grades.append(grade)`),
    pyNote("self — ссылка на конкретный объект, а не глобальная переменная.")
  ],
  quality: [
    pyH("Маленький тест"),
    pyCode(`def is_even(number):\n    return number % 2 == 0\n\nassert is_even(4)\nassert not is_even(3)`),
    pyNote("Для проекта удобнее использовать pytest: функции test_* автоматически находят тесты.")
  ],
  async: [
    pyH("Асинхронный пример"),
    pyCode(`import asyncio\n\nasync def greet():\n    await asyncio.sleep(1)\n    return "Привет"\n\nprint(asyncio.run(greet()))`),
    pyNote("async def создаёт корутину, await приостанавливает её без блокировки всего потока.")
  ],
  project: [
    pyH("Добавляем сохранение задач"),
    pyCode(`import json\n\ndef save_tasks(tasks, path="tasks.json"):\n    with open(path, "w", encoding="utf-8") as file:\n        json.dump(tasks, file, ensure_ascii=False, indent=2)`),
    pyNote("Отдели сохранение и загрузку от интерфейса — так проект проще тестировать.")
  ]
};

const extraQuestions = {
  welcome: [
    pyChoice("Что выведет f\"Привет, {name}!\" при name = \"Аня\"?", ["Привет, Аня!", "Привет, {name}!", "Ошибку", "name"], 0, "Фигурные скобки в f-строке заменяются значением переменной."),
    pyText("Какой символ начинает комментарий в Python?", ["#"], "Символ # начинает комментарий; текст после него интерпретатор игнорирует."),
    pyMulti("Какие действия помогают лучше освоить первый урок?", ["Сохранить пример в .py-файле", "Запустить код и изменить его", "Только прочитать синтаксис"], [0, 1], "Практика с запуском и экспериментами закрепляет материал быстрее.")
  ],
  basics: [
    pyChoice("Что вернёт float(\"3.5\")?", ["3.5 типа float", "Строку \"3.5\"", "Целое 3", "Ошибку"], 0, "float преобразует строку в число с плавающей точкой."),
    pyText("Какая встроенная функция возвращает длину строки?", ["len"], "len(\"Python\") вернёт 6."),
    pyMulti("Какие встроенные коллекции изменяемы?", ["list", "dict", "tuple", "str"], [0, 1], "Список и словарь можно изменять, а кортеж и строку — нет.")
  ],
  conditions: [
    pyChoice("Какой результат у выражения True and False?", ["False", "True", "None", "Ошибку"], 0, "and возвращает False, если хотя бы одно условие ложно."),
    pyText("Какой оператор сравнивает два значения на равенство?", ["=="], "Одинарный = используется для присваивания, а == — для сравнения."),
    pyChoice("Для чего нужен elif?", ["Для добавления альтернативной ветки", "Для создания функции", "Для выхода из цикла", "Для импорта модуля"], 0, "elif проверяет следующее условие, если предыдущие были ложными.")
  ],
  loops: [
    pyChoice("Что выведет цикл for number in range(2): print(number)?", ["0, 1", "1, 2", "0, 1, 2", "2, 1"], 0, "range(2) выдаёт 0 и 1, не включая верхнюю границу."),
    pyText("Какая инструкция пропускает текущую итерацию цикла?", ["continue"], "continue переходит к следующей итерации."),
    pyMulti("Какие инструкции управляют выполнением цикла?", ["break", "continue", "stop", "exit"], [0, 1], "break завершает цикл, continue переходит к следующей итерации.")
  ],
  functions: [
    pyChoice("Что выведет print(add(2, 3)) для функции def add(a, b): return a + b?", ["5", "23", "None", "Ошибку"], 0, "Функция складывает параметры и возвращает результат 5."),
    pyChoice("Что вернёт функция без инструкции return?", ["None", "0", "Пустую строку", "Ошибку"], 0, "Если return не указан, функция возвращает None."),
    pyMulti("Какие преимущества имеют параметры по умолчанию?", ["Меньше обязательных аргументов", "Позволяют вызвать функцию с частью параметров", "Меняют тип всех аргументов"], [0, 1], "Параметр со значением по умолчанию можно не передавать при вызове.")
  ],
  collections: [
    pyChoice("Как безопасно прочитать отсутствующий ключ user[\"city\"]?", ["user.get(\"city\", \"Неизвестно\")", "user[\"city\"]", "user.pop(\"city\")", "user.keys(\"city\")"], 0, "get возвращает указанное значение по умолчанию вместо KeyError."),
    pyText("Какой метод добавляет элемент в конец списка?", ["append"], "items.append(\"новый элемент\") добавляет значение в конец."),
    pyMulti("Какие методы работают со списками?", ["append", "pop", "add", "discard"], [0, 1], "append и pop — методы list; add и discard относятся к set.")
  ],
  modules: [
    pyChoice("Как подключить модуль math?", ["import math", "include math", "using math", "require math"], 0, "import math загружает модуль и даёт доступ к math.sqrt."),
    pyChoice("Какой командой запускают Python-файл script.py?", ["python script.py", "python -m pip script.py", "git script.py", "pip script.py"], 0, "Интерпретатор запускает файл командой python script.py."),
    pyChoice("Как импортировать только sqrt из math?", ["from math import sqrt", "import math.sqrt", "from sqrt import math", "include math.sqrt"], 0, "from math import sqrt позволяет вызывать sqrt(81).")
  ],
  errors: [
    pyChoice("Какое исключение возникнет при делении на ноль?", ["ZeroDivisionError", "ValueError", "KeyError", "TypeError"], 0, "Деление целого числа на ноль вызывает ZeroDivisionError."),
    pyText("Какое исключение возникнет при вызове len(42)?", ["TypeError"], "len ожидает объект с длиной, а целое число её не имеет."),
    pyMulti("Какие действия помогают обработать ошибку?", ["try/except", "Записать сообщение в лог", "Пропустить все ошибки без проверки"], [0, 1], "Обработка и логирование помогают понять проблему, не скрывая её бесследно.")
  ],
  files: [
    pyChoice("Какая функция читает JSON из файла?", ["json.load", "json.dump", "csv.Reader", "pathlib.Path"], 0, "json.load восстанавливает данные из файла."),
    pyText("Какой метод сериализует объект в JSON?", ["json.dump"], "json.dump записывает объект в JSON-формат."),
    pyChoice("Какой encoding лучше использовать для русских текстов?", ["UTF-8", "ASCII", "UTF-16 без необходимости", "Latin-1"], 0, "UTF-8 поддерживает русские символы и является стандартным выбором.")
  ],
  oop: [
    pyChoice("Какой метод автоматически вызывается при создании объекта?", ["__init__", "__start__", "__main__", "__create__"], 0, "__init__ инициализирует новый объект."),
    pyChoice("Что создаёт вызов Student(\"Аня\")?", ["Объект класса Student", "Новый модуль", "Функцию без данных", "Класс без объекта"], 0, "Вызов класса создаёт конкретный экземпляр — объект."),
    pyMulti("Какие методы можно определить внутри класса?", ["__init__", "greet", "print", "import"], [0, 1], "Методы класса объявляются внутри его тела; print и import — отдельные инструкции.")
  ],
  quality: [
    pyChoice("Что делает assert is_even(4)?", ["Проверяет условие и падает при ложном результате", "Выводит число 4", "Создаёт функцию", "Останавливает интерпретатор всегда"], 0, "assert полезен для проверок и тестовых сценариев."),
    pyText("Каким префиксом обычно начинаются тестовые функции в pytest?", ["test_"], "pytest автоматически находит функции с префиксом test_."),
    pyMulti("Какие практики делают код чище?", ["Осмысленные имена", "Небольшие функции", "Тесты для важных случаев"], [0, 1, 2], "Читаемость, маленькие функции и тесты упрощают изменение кода.")
  ],
  async: [
    pyChoice("Как объявить асинхронную функцию?", ["async def", "def async", "await def", "async function"], 0, "async def объявляет корутину."),
    pyMulti("Какие ключевые слова участвуют в асинхронном коде?", ["async", "await", "def", "class"], [0, 1, 2], "async и def объявляют корутину, await ожидает результат асинхронной операции."),
    pyMulti("Когда особенно полезен asyncio?", ["Много сетевых запросов", "Независимые ожидающие операции", "Замена каждого CPU-расчёта"], [0, 1], "asyncio хорошо подходит для задач ввода-вывода с ожиданием.")
  ],
  project: [
    pyChoice("Какой формат удобен для сохранения списка задач?", ["JSON", "Только бинарный exe", "HTML-таблица", "Звуковой файл"], 0, "JSON позволяет сохранить структурированные данные в текстовом виде."),
    pyText("Какая функция добавляет номера при переборе списка?", ["enumerate"], "enumerate(tasks, start=1) возвращает пары индекс и элемент."),
    pyChoice("Какой тест проверит добавление задачи?", ["Тест, который вызывает add_task и проверяет содержимое списка", "Тест без вызова кода", "Тест, который только читает описание"], 0, "Хороший тест проверяет результат конкретной операции.")
  ]
};

window.PYTHON_COURSE.forEach((lesson) => {
  if (extraSections[lesson.id]) lesson.sections.push(...extraSections[lesson.id]);
  if (extraQuestions[lesson.id]) lesson.quiz.push(...extraQuestions[lesson.id]);
});

const additionalLessons = [
  {
    id: "numbers",
    module: "Основы",
    title: "Числа и математика",
    description: "Работаем с целыми и дробными числами, делением, округлением и математическими функциями.",
    duration: "8 мин",
    tip: "Проверяй результат небольшого выражения прямо в интерактивном интерпретаторе.",
    sections: [
      pyP(`Python различает целые числа int и числа с плавающей точкой float. Арифметические операторы работают с обоими типами.`),
      pyH(`Деление и остаток`),
      pyCode(`import math\n\nprice = 19.90\nquantity = 3\ntotal = price * quantity\n\nprint(total)          # 59.7\nprint(total // 2)     # 29.0\nprint(total % 2)      # 1.7\nprint(math.ceil(total))  # 60`),
      pyUl([`// — деление с отбрасыванием дробной части.`, `% — остаток от деления.`, `** — возведение в степень.`, `round(number, digits) — округление до нужного количества знаков.`]),
      pyNote(`Из-за двоичного представления чисел 0.1 + 0.2 может дать 0.30000000000000004. Для отображения денег используй Decimal или аккуратное округление.`)
    ],
    quiz: [
      pyChoice(`Чему равно 7 // 2?`, [`3`, `3.5`, `1`, `4`], 0, `Целочисленное деление отбрасывает дробную часть: 7 // 2 = 3.`),
      pyText(`Какая встроенная функция округляет число?`, [`round`], `round(3.14159, 2) вернёт 3.14.`),
      pyChoice(`Чему равен остаток 7 % 2?`, [`1`, `3`, `3.5`, `0`], 0, `7 делится на 2 с остатком 1.`),
      pyChoice(`Что вернёт math.ceil(2.1)?`, [`3`, `2`, `2.1`, `2.0`], 0, `ceil округляет число вверх до ближайшего целого.`),
      pyMulti(`Какие типы используются для чисел?`, [`int`, `float`, `str`, `list`], [0, 1], `int хранит целые числа, float — числа с плавающей точкой.`)
    ]
  },
  {
    id: "strings",
    module: "Основы",
    title: "Строки и f-строки",
    description: "Форматируем текст, обращаемся к символам и используем полезные методы строк.",
    duration: "9 мин",
    tip: "f-строка — самый удобный способ вставить значения переменных в текст.",
    sections: [
      pyP(`Строка str — последовательность символов. Python позволяет обращаться к отдельному символу по индексу и создавать новые строки методами.`),
      pyH(`Форматирование текста`),
      pyCode(`name = "Аня"\nage = 20\n\nprint(f"{name} — {age} лет")\nprint(f"Следующий год: {age + 1}")`),
      pyH(`Индексы и методы`),
      pyCode(`word = "Python"\n\nprint(word[0])       # P\nprint(word[-1])      # n\nprint(word.upper())  # PYTHON\nprint(word.lower())  # python`),
      pyUl([`len(text) — длина строки.`, `strip() — удаляет пробелы по краям.`, `split() — разбивает строку на части.`, `replace(old, new) — заменяет фрагменты текста.`]),
      pyNote(`Строки неизменяемы: методы вроде upper() возвращают новую строку, а исходную не меняют.`)
    ],
    quiz: [
      pyChoice(`Что выведет print(f\"Hi, {name}!\") при name = \"Аня\"?`, [`Hi, Аня!`, `Hi, {name}!`, `Hi, name!`, `Ошибку`], 0, `f-строка подставляет значение переменной name.`),
      pyText(`Какой метод переводит строку в верхний регистр?`, [`upper`], `word.upper() возвращает новую строку в верхнем регистре.`),
      pyChoice(`Какой символ вернёт word[0] для word = \"Python\"?`, [`P`, `y`, `n`, `O`], 0, `Индексация начинается с нуля, поэтому первый символ — P.`),
      pyMulti(`Какие методы принадлежат строкам?`, [`upper`, `split`, `append`, `pop`], [0, 1], `upper и split — методы str; append и pop — методы list.`),
      pyText(`Какая функция возвращает количество символов в строке?`, [`len`], `len(\"Python\") вернёт 6.`)
    ]
  },
  {
    id: "comprehensions",
    module: "Структуры данных",
    title: "Генераторы списков",
    description: "Создаём списки коротко и читаемо с помощью comprehensions и условий.",
    duration: "8 мин",
    tip: "Если выражение становится длинным, лучше написать обычный цикл.",
    sections: [
      pyP(`Генератор списка позволяет построить новый список из итерируемого объекта в одной строке. Он полезен для преобразования и фильтрации данных.`),
      pyH(`Преобразование элементов`),
      pyCode(`numbers = [1, 2, 3, 4, 5]\nsquares = [number ** 2 for number in numbers]\nprint(squares)  # [1, 4, 9, 16, 25]`),
      pyH(`Фильтрация`),
      pyCode(`words = [\"Python\", \"code\", \"fun\"]\nlong_words = [word.upper() for word in words if len(word) > 3]\nprint(long_words)  # ['PYTHON', 'CODE']`),
      pyNote(`Генератор списка использует квадратные скобки. Круглые скобки создают generator expression, который лениво выдаёт элементы.`)
    ],
    quiz: [
      pyChoice(`Что вернёт [n * n for n in range(1, 4)]?`, [`[1, 4, 9]`, `[1, 2, 3]`, `[2, 4, 6]`, `[1, 4, 9, 16]`], 0, `Для каждого n от 1 до 3 выражение n * n добавляется в список.`),
      pyText(`Какое ключевое слово фильтрует элементы в генераторе списка?`, [`if`], `if len(word) > 3 оставляет только элементы, удовлетворяющие условию.`),
      pyChoice(`Как создать генератор выражения вместо списка?`, [`(n * n for n in numbers)`, `[n * n for n in numbers]`, `{n * n for n in numbers}`, `n * n for n in numbers`], 0, `Круглые скобки создают generator expression.`),
      pyMulti(`Какие части есть в генераторе списка?`, [`Выражение для элемента`, `Итерируемый объект`, `Ключевое слово for`, `Обязательный return`], [0, 1, 2], `Генератор состоит из выражения, for и итерируемого объекта; return не нужен.`),
      pyText(`Какая функция проверяет количество символов в слове?`, [`len`], `len(word) возвращает длину строки.`)
    ]
  },
  {
    id: "args",
    module: "Функции",
    title: "Аргументы и значения по умолчанию",
    description: "Передаём параметры по имени, задаём значения по умолчанию и собираем дополнительные аргументы.",
    duration: "10 мин",
    tip: "Именованные аргументы делают вызов функции понятнее и менее подверженным ошибкам.",
    sections: [
      pyP(`Функция может принимать обязательные параметры, параметры со значениями по умолчанию и дополнительные аргументы.`),
      pyH(`Значения по умолчанию`),
      pyCode(`def greet(name, greeting=\"Привет\"):\n    return f\"{greeting}, {name}!\"\n\nprint(greet(\"Аня\"))\nprint(greet(\"Аня\", greeting=\"Здравствуйте\"))`),
      pyH(`*args и **kwargs`),
      pyCode(`def sum_all(*numbers):\n    return sum(numbers)\n\ndef show_user(**details):\n    return details\n\nprint(sum_all(1, 2, 3))\nprint(show_user(name=\"Аня\", age=20))`),
      pyNote(`Не используй изменяемый список или словарь как значение по умолчанию. Лучше default=None и создать новый объект внутри функции.`)
    ],
    quiz: [
      pyChoice(`Как вызвать greet(\"Аня\") с greeting по умолчанию?`, [`greet(\"Аня\")`, `greet(name=\"Аня\", greeting=None)`, `greet()`, `greet(greeting=\"Аня\")`], 0, `name — обязательный параметр, а greeting получит значение по умолчанию.`),
      pyText(`Какой символ собирает дополнительные позиционные аргументы в кортеж?`, [`*args`], `*args собирает оставшиеся позиционные аргументы.`),
      pyChoice(`Что делает show_user(name=\"Аня\")?`, [`Передаёт именованный аргумент`, `Создаёт глобальную переменную`, `Вызывает print`, `Импортирует модуль`], 0, `Аргументы с именем попадают в kwargs как пары ключ-значение.`),
      pyMulti(`Какие виды аргументов существуют в Python?`, [`Позиционные`, `Именованные`, `С значениями по умолчанию`, `Обязательно статические`], [0, 1, 2], `Python поддерживает позиционные, именованные и параметры со значениями по умолчанию.`),
      pyText(`Какая встроенная функция суммирует элементы итерируемого объекта?`, [`sum`], `sum([1, 2, 3]) вернёт 6.`)
    ]
  },
  {
    id: "tuples_sets",
    module: "Структуры данных",
    title: "Кортежи и множества",
    description: "Храним неизменяемые пары и уникальные значения с помощью tuple и set.",
    duration: "8 мин",
    tip: "Используй кортеж для фиксированной структуры данных, а множество — для уникальности.",
    sections: [
      pyP(`Кортеж tuple похож на список, но после создания его элементы нельзя изменить. Множество set хранит только уникальные значения.`),
      pyH(`Кортежи`),
      pyCode(`point = (10, 20)\nx, y = point\nprint(x, y)  # 10 20`),
      pyH(`Множества`),
      pyCode(`tags = {\"python\", \"code\"}\ntags.add(\"fun\")\ntags.discard(\"code\")\nprint(tags)\nprint(len(tags))`),
      pyUl([`add(item) добавляет элемент, если его ещё нет.`, `discard(item) удаляет элемент без ошибки при отсутствии.`, `union и intersection находят объединение и пересечение.`]),
      pyNote(`Порядок элементов set не гарантирован. Если нужен порядок и уникальность, используй dict.fromkeys или отдельный список.`)
    ],
    quiz: [
      pyChoice(`Можно ли изменить элемент кортежа после создания?`, [`Нет`, `Да, через append`, `Да, через update`, `Да, через pop`], 0, `Кортеж неизменяем: его элементы нельзя заменить или удалить.`),
      pyText(`Какой метод добавляет элемент в множество?`, [`add`], `tags.add(\"new\") добавляет уникальное значение.`),
      pyChoice(`Что вернёт len({\"a\", \"a\", \"b\"})?`, [`2`, `3`, `1`, `4`], 0, `В множестве дубликаты удаляются, поэтому остаются a и b.`),
      pyMulti(`Какие методы работают с множествами?`, [`add`, `discard`, `append`, `pop`], [0, 1], `add и discard — методы set; append — метод list.`),
      pyText(`Какая функция возвращает количество элементов в кортеже?`, [`len`], `len((10, 20)) вернёт 2.`)
    ]
  },
  {
    id: "venv",
    module: "Экосистема",
    title: "Виртуальные окружения и pip",
    description: "Изолируем зависимости проекта, устанавливаем пакеты и сохраняем requirements.",
    duration: "9 мин",
    tip: "Каждый проект лучше запускать в собственном виртуальном окружении.",
    sections: [
      pyP(`Виртуальное окружение изолирует зависимости одного проекта от других. Это помогает избежать конфликтов версий пакетов.`),
      pyH(`Создание окружения`),
      pyCode(`python -m venv .venv\n\n# macOS / Linux\nsource .venv/bin/activate\n\n# Windows PowerShell\n.venv\\Scripts\\Activate.ps1`),
      pyH(`Установка и сохранение пакетов`),
      pyCode(`python -m pip install requests\npython -m pip freeze > requirements.txt`),
      pyUl([`venv создаёт изолированную среду.`, `pip устанавливает пакеты.`, `requirements.txt фиксирует зависимости проекта.`]),
      pyNote(`Папку .venv не нужно добавлять в Git. В requirements.txt сохраняй только зависимости, необходимые проекту.`)
    ],
    quiz: [
      pyChoice(`Зачем нужен venv?`, [`Изолировать зависимости проекта`, `Создать графический интерфейс`, `Скомпилировать Python в exe`, `Удалить все пакеты`], 0, `venv отделяет зависимости проекта от других проектов.`),
      pyText(`Какой инструмент устанавливает пакеты?`, [`pip`, `python -m pip`], `python -m pip install requests устанавливает requests.`),
      pyChoice(`Как активировать виртуальное окружение в Linux?`, [`source .venv/bin/activate`, `python .venv/install`, `pip activate`, `git activate`], 0, `source активирует окружение в текущем терминале.`),
      pyMulti(`Какие команды относятся к работе с зависимостями?`, [`python -m venv .venv`, `python -m pip install requests`, `python script.py`, `git commit`], [0, 1], `venv создаёт среду, pip устанавливает пакеты.`),
      pyText(`Какой файл часто содержит список зависимостей?`, [`requirements.txt`], `requirements.txt позволяет восстановить зависимости проекта.`)
    ]
  },
  {
    id: "debugging",
    module: "Качество кода",
    title: "Отладка и логи",
    description: "Находим ошибки с помощью traceback, logging и постепенной проверки программы.",
    duration: "10 мин",
    tip: "Читай traceback снизу вверх: последняя строка обычно показывает место ошибки.",
    sections: [
      pyP(`Отладка — это систематический способ найти причину неправильного поведения. Traceback показывает стек вызовов, а logging помогает записывать важные события.`),
      pyH(`Логирование`),
      pyCode(`import logging\n\nlogging.basicConfig(level=logging.INFO)\nlogging.info(\"Запуск программы\")\nlogging.debug(\"Значение: %s\", value)`),
      pyH(`Проверка ошибок`),
      pyCode(`try:\n    result = 10 / divisor\nexcept ZeroDivisionError:\n    logging.exception(\"Не удалось разделить\")\n    raise`),
      pyUl([`Прочитай последнюю строку traceback.`, `Проверь типы и граничные значения.`, `Добавь небольшие проверки и тесты.`, `Не оставляй лишние print в production.`]),
      pyNote(`logging.exception сохраняет полный traceback, что особенно полезно при обработке исключения.`)
    ],
    quiz: [
      pyChoice(`Какой модуль используется для логирования?`, [`logging`, `debug`, `trace`, `errors`], 0, `logging позволяет настраивать уровень и место вывода сообщений.`),
      pyText(`Какой метод записывает сообщение с полной информацией об исключении?`, [`logging.exception`], `logging.exception вызывается внутри except.`),
      pyChoice(`Что показывает traceback?`, [`Стек вызовов и место ошибки`, `Содержимое всех файлов`, `Скорость сети`, `Версию Git`], 0, `Traceback помогает отследить цепочку вызовов до ошибки.`),
      pyMulti(`Какие действия помогают отладить программу?`, [`Прочитать traceback`, `Проверить граничные значения`, `Игнорировать все предупреждения`], [0, 1], `Traceback и проверка граничных значений дают конкретную информацию.`),
      pyText(`Какой уровень логирования подходит для подробной диагностики?`, [`DEBUG`, `debug`], `DEBUG — самый подробный уровень для технической информации.`)
    ]
  },
  {
    id: "data_formats",
    module: "Данные",
    title: "CSV, даты и pathlib",
    description: "Работаем с табличными данными, датами и путями стандартной библиотеки.",
    duration: "12 мин",
    tip: "Для CSV используй csv.DictReader, а для путей — pathlib вместо склеивания строк.",
    sections: [
      pyP(`Стандартная библиотека Python позволяет работать с CSV, датами и файловыми путями без дополнительных пакетов.`),
      pyH(`Чтение CSV`),
      pyCode(`import csv\n\nwith open(\"students.csv\", encoding=\"utf-8\", newline=\"\") as file:\n    for row in csv.DictReader(file):\n        print(row[\"name\"], row[\"score\"])`),
      pyH(`Даты и пути`),
      pyCode(`from datetime import date\nfrom pathlib import Path\n\ntoday = date.today()\nfolder = Path(\"data\")\nfile = folder / \"notes.txt\"\nprint(today, file)`),
      pyNote(`При работе с CSV открывай файл с newline=\"\" и encoding=\"utf-8\".`)
    ],
    quiz: [
      pyChoice(`Какой класс читает CSV с именованными колонками?`, [`csv.DictReader`, `csv.Writer`, `json.dump`, `pathlib.Path`], 0, `DictReader создаёт словарь для каждой строки.`),
      pyText(`Какой модуль предоставляет класс date?`, [`datetime`], `from datetime import date импортирует класс даты.`),
      pyChoice(`Какой объект представляет путь к файлу?`, [`pathlib.Path`, `csv.Reader`, `datetime.date`, `json.JSON`], 0, `Path удобно объединяет части пути с помощью оператора /.`),
      pyMulti(`Какие модули входят в стандартную библиотеку?`, [`csv`, `datetime`, `pathlib`, `requests`], [0, 1, 2], `csv, datetime и pathlib входят в стандартную библиотеку; requests — внешний пакет.`),
      pyText(`Какой класс DictReader создаёт для каждой строки?`, [`dict`, `словарь`], `Каждая строка представляется словарём с ключами колонок.`)
    ]
  },
  {
    id: "dataclasses",
    module: "Объекты",
    title: "Dataclasses и типизация",
    description: "Уменьшаем boilerplate классов с dataclass и добавляем подсказки типов.",
    duration: "10 мин",
    tip: "Type hints помогают читать код и находить ошибки до запуска.",
    sections: [
      pyP(`Dataclass автоматически создаёт методы инициализации, сравнения и представления для класса с полями.`),
      pyH(`Класс задачи`),
      pyCode(`from dataclasses import dataclass\n\n@dataclass\nclass Task:\n    title: str\n    done: bool = False\n\ntask = Task(\"Изучить Python\")\nprint(task)`),
      pyH(`Подсказки типов`),
      pyCode(`def add(a: int, b: int) -> int:\n    return a + b\n\nprint(add(2, 3))`),
      pyNote(`Type hints — это подсказки для человека и инструментов, а не обязательная проверка во время выполнения.`)
    ],
    quiz: [
      pyChoice(`Что делает декоратор @dataclass?`, [`Автоматизирует стандартные методы класса`, `Создаёт веб-страницу`, `Запускает тесты`, `Импортирует модуль`], 0, `dataclass генерирует init, repr и другие стандартные методы.`),
      pyText(`Какой декоратор упрощает описание класса данных?`, [`dataclass`, `@dataclass`], `from dataclasses import dataclass позволяет использовать @dataclass.`),
      pyChoice(`Что означает а: int в объявлении функции?`, [`Подсказку типа для параметра a`, `Обязательное преобразование во время выполнения`, `Создание глобальной переменной`, `Ошибку синтаксиса`], 0, `Аннотация описывает ожидаемый тип параметра.`),
      pyMulti(`Какие преимущества дают dataclasses?`, [`Меньше boilerplate`, `Автоматический repr`, `Автоматическая проверка всех значений`], [0, 1], `Dataclass упрощает класс, но не заменяет валидацию данных.`),
      pyText(`Какой символ используется для указания типа возвращаемого значения?`, [`->`], `Пример: def add(a: int, b: int) -> int.`)
    ]
  },
  {
    id: "git",
    module: "Качество кода",
    title: "Git и командная работа",
    description: "Сохраняем версии кода, работаем с ветками и синхронизируем изменения.",
    duration: "11 мин",
    tip: "Делай небольшие commit с понятным описанием изменения.",
    sections: [
      pyP(`Git сохраняет историю изменений и позволяет параллельно работать над разными частями проекта.`),
      pyH(`Базовый рабочий процесс`),
      pyCode(`git status\ngit add app.py\ngit commit -m \"Добавить обработку ошибок\"\ngit push`),
      pyH(`Ветки`),
      pyCode(`git switch -c feature/tests\n# работа над тестами\ngit switch main\ngit merge feature/tests`),
      pyUl([`status показывает изменения.`, `add добавляет файлы в staging area.`, `commit сохраняет снимок изменений.`, `pull получает изменения из удалённого репозитория.`]),
      pyNote(`Не добавляй в Git пароли, токены и файлы .venv. Используй .gitignore для служебных файлов.`)
    ],
    quiz: [
      pyChoice(`Какая команда сохраняет изменения в локальной истории?`, [`git commit`, `git push`, `git clone`, `git status`], 0, `commit создаёт снимок изменений в локальном репозитории.`),
      pyText(`Какая команда показывает состояние рабочего каталога?`, [`git status`, `status`], `git status показывает изменённые и непроиндексированные файлы.`),
      pyChoice(`Для чего нужна ветка?`, [`Для независимой работы над изменениями`, `Для удаления репозитория`, `Для установки Python`, `Для создания APK`], 0, `Ветка позволяет изолировать изменения от основной линии разработки.`),
      pyMulti(`Какие практики полезны при работе с Git?`, [`Небольшие commit`, `Понятные сообщения`, `Публикация токенов в коде`], [0, 1], `Маленькие commit и понятные сообщения упрощают review.`),
      pyText(`Какая команда получает изменения из удалённого репозитория?`, [`git pull`, `pull`], `git pull загружает и объединяет удалённые изменения.`)
    ]
  },
  {
    id: "apis",
    module: "Современный Python",
    title: "API и HTTP-запросы",
    description: "Получаем JSON с удалённого сервера и правильно обрабатываем ошибки запросов.",
    duration: "12 мин",
    tip: "Всегда указывай timeout и проверяй HTTP-статус перед разбором ответа.",
    sections: [
      pyP(`HTTP API позволяет программе обмениваться данными с удалённым сервисом. Для запросов часто используют пакет requests.`),
      pyH(`Безопасный GET-запрос`),
      pyCode(`import requests\n\nresponse = requests.get(\n    \"https://api.example.com/items\",\n    timeout=10\n)\nresponse.raise_for_status()\ndata = response.json()\nprint(data)`),
      pyH(`HTTP-статусы`),
      pyUl([`200 — успех.`, `400 — некорректный запрос.`, `404 — ресурс не найден.`, `500 — ошибка сервера.`]),
      pyNote(`Не храни API-ключи в исходном коде. Используй переменные окружения и не публикуй секретные значения.`)
    ],
    quiz: [
      pyChoice(`Какой пакет часто используют для HTTP-запросов?`, [`requests`, `sqlite3`, `unittest`, `csv`], 0, `requests упрощает отправку HTTP-запросов и разбор ответов.`),
      pyText(`Какой параметр requests.get ограничивает время ожидания?`, [`timeout`, `time`], `timeout=10 завершает ожидание после 10 секунд.`),
      pyChoice(`Что означает HTTP 404?`, [`Ресурс не найден`, `Успешный ответ`, `Ошибка аутентификации`, `Некорректный JSON`], 0, `404 сообщает, что запрошенный ресурс не найден.`),
      pyMulti(`Какие практики безопасны при работе с API?`, [`Указать timeout`, `Проверить HTTP-статус`, `Публиковать API-ключ в Git`], [0, 1], `Timeout и проверка статуса делают запрос надёжнее; секрет не должен попадать в репозиторий.`),
      pyText(`Какой метод проверяет статус ответа и вызывает исключение при ошибке?`, [`raise_for_status`, `response.raise_for_status`], `response.raise_for_status() помогает обработать HTTP-ошибки.`)
    ]
  }
];

window.PYTHON_COURSE.push(...additionalLessons);

const courseOrder = [
  "welcome", "basics", "numbers", "strings", "conditions", "loops",
  "comprehensions", "functions", "args", "collections", "tuples_sets",
  "modules", "venv", "errors", "debugging", "files", "data_formats",
  "oop", "dataclasses", "quality", "git", "async", "apis", "project"
];

window.PYTHON_COURSE.sort((a, b) => {
  const aIndex = courseOrder.indexOf(a.id);
  const bIndex = courseOrder.indexOf(b.id);
  return (aIndex < 0 ? 999 : aIndex) - (bIndex < 0 ? 999 : bIndex);
});
