## tokenizes: tokens

```
comment[0,10|2,8|0,2]/* name[11,12] ([12,13] )[13,14] ;[14,15] comment[16,26|18,24|16,18]/* name[27,28] ([28,29] )[29,30] ;[30,31] comment[32,43|34,41|32,34]/* name[44,45] ([45,46] )[46,47] ;[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: ExpressionStatement[11,15]
    expression: CallExpression[11,14]
      callee: Identifier[11,12] name="f"
  body[1]: ExpressionStatement[27,31]
    expression: CallExpression[27,30]
      callee: Identifier[27,28] name="g"
  body[2]: ExpressionStatement[44,48]
    expression: CallExpression[44,47]
      callee: Identifier[44,45] name="h"
```

## prints {"mode":"beautify"}: code

```
f();
g();
h();
```

## prints {"mode":"minify"}: code

```
f();g();h();
```

## prints {"mode":"copy"}: code

```
/* keep */ f(); /* drop */ g(); /* keep2 */ h();
```

## prints {"mode":"minify","compress":false,"mangle":false,"format":{"comments":{"fixture":"keepComment"}}}: code

```
/* keep */f();g();/* keep2 */h();
```
