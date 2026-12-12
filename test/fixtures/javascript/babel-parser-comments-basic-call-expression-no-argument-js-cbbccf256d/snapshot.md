## tokenizes: tokens

```
name[0,3] comment[4,11|6,9|4,6]/* ([12,13] comment[13,20|15,18|13,15]/* )[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: CallExpression[0,21]
      callee: Identifier[0,3] name="foo"
```

## prints {"mode":"beautify"}: code

```
foo();
```

## prints {"mode":"copy"}: code

```
foo /* 1 */ (/* 2 */)

```
