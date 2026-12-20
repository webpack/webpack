## tokenizes: tokens

```
comment[0,8|2,6|0,2]/* name[9,10] ([10,11] )[11,12] ;[12,13] comment[14,21|16,19|14,16]/* name[22,23] ([23,24] )[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: ExpressionStatement[9,13]
    expression: CallExpression[9,12]
      callee: Identifier[9,10] name="f"
  body[1]: ExpressionStatement[22,26]
    expression: CallExpression[22,25]
      callee: Identifier[22,23] name="g"
```

## prints {"mode":"beautify"}: code

```
f();
g();
```

## prints {"mode":"minify"}: code

```
f();g();
```

## prints {"mode":"minify","compress":false,"mangle":false,"format":{}}: code

```
/*! a */f();g();
```

## prints {"mode":"copy"}: code

```
/*! a */ f(); /* b */ g();
```
