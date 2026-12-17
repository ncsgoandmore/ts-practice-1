# Демонстрация ошибок компилятора

Ошибочные строки запускались отдельно командой `npx tsc --noEmit`, после проверки были исправлены.

## Присвоение значения несовместимого типа

```text
error TS2322: Type 'number' is not assignable to type 'string'.
error TS2322: Type 'string' is not assignable to type 'number'.
error TS2322: Type 'number' is not assignable to type 'boolean'.
```

Исправление: присваивать значение того же типа. Для переменной, которая может иметь разные типы, явно указать объединение типов.

## Вызовы функций

```text
error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
error TS2554: Expected 3 arguments, but got 2.
error TS2345: Argument of type 'number' is not assignable to parameter of type 'string'.
```

Исправление: передавать аргументы нужного типа и не пропускать обязательные параметры.

## Null при включённом strict

```text
error TS2322: Type 'null' is not assignable to type 'string'.
```

Причина: `strict: true` включает `strictNullChecks`. Исправление: `let userName: string | null = null;` или начальное значение `""`.

## Функция с возвращаемым типом string не возвращает значение

```text
error TS2355: A function whose declared type is neither 'void' nor 'any' must return a value.
```

Исправление: добавить возврат строки либо изменить тип результата на `void`, если побочный эффект и есть цель функции.
