## tokenizes: tokens

```
([0,1] )[1,2] =>[3,5] ([6,7] name[7,12] )[12,13] ;[13,14] ([15,16] name[16,21] )[21,22] =>[23,25] ([26,27] ([27,28] name[28,33] )[33,34] )[34,35] ;[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: ArrowFunctionExpression[0,13] expression
      body: Identifier[7,12] name="value"
  body[1]: ExpressionStatement[15,36]
    expression: ArrowFunctionExpression[15,35] expression
      params: Identifier[16,21] name="first"
      body: Identifier[28,33] name="first"
```

## prints {"mode":"beautify"}: code

```
() => value;
(first) => first;
```

## prints {"mode":"minify"}: code

```
()=>value;first=>first;
```

## prints {"mode":"copy"}: code

```
() => (value); (first) => ((first));
```
