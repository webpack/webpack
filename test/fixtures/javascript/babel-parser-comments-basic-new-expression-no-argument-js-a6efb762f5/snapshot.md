## tokenizes: tokens

```
new[0,3] name[4,5] comment[6,13|8,11|6,8]/* ([14,15] comment[15,22|17,20|15,17]/* )[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: NewExpression[0,23]
      callee: Identifier[4,5] name="C"
```

## prints {"mode":"beautify"}: code

```
new C();
```

## prints {"mode":"copy"}: code

```
new C /* 1 */ (/* 2 */)

```

## prints {"mode":"minify"}: code

```
new C;
```
