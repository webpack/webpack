## tokenizes: tokens

```
name[0,5] comment[6,13|8,11|6,8]/* ([14,15] comment[15,22|17,20|15,17]/* )[22,23] comment[24,31|26,29|24,26]/* end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: CallExpression[0,23]
      callee: Identifier[0,5] name="async"
```

## prints {"mode":"beautify"}: code

```
async();
```

## prints {"mode":"copy"}: code

```
async /* 1 */ (/* 2 */) /* 3 */

```
