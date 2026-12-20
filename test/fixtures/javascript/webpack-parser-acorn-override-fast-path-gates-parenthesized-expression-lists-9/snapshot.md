## tokenizes: tokens

```
([0,1] ([1,2] name[2,7] )[7,8] =>[9,11] ([12,13] name[13,18] )[18,19] )[19,20] ([20,21] ([21,22] name[22,28] )[28,29] )[29,30] ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,31]
    expression: CallExpression[0,30]
      callee: ArrowFunctionExpression[1,19] expression
        params: Identifier[2,7] name="first"
        body: Identifier[13,18] name="first"
      arguments: Identifier[22,28] name="second"
```

## prints {"mode":"beautify"}: code

```
((first) => first)(second);
```

## prints {"mode":"minify"}: code

```
(first=>first)(second);
```

## prints {"mode":"copy"}: code

```
((first) => (first))((second));
```
