## tokenizes: tokens

```
name[0,5] ([5,6] name[6,7] ([7,8] )[8,9] )[9,10] ;[10,11] ([12,13] name[13,14] ([14,15] )[15,16] )[16,17] ;[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: CallExpression[0,10]
      callee: Identifier[0,5] name="async"
      arguments: CallExpression[6,9]
        callee: Identifier[6,7] name="a"
  body[1]: ExpressionStatement[12,18]
    expression: CallExpression[13,16]
      callee: Identifier[13,14] name="a"
```

## prints {"mode":"beautify"}: code

```
async(a());
a();
```

## prints {"mode":"minify"}: code

```
async(a());a();
```

## prints {"mode":"copy"}: code

```
async(a());
(a());

```
