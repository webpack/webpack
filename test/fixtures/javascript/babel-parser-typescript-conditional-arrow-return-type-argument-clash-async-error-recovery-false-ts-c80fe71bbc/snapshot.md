## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] ?[6,7] name[8,13] ([13,14] name[14,15] ,[15,16] name[17,18] )[18,19] :[20,21] name[22,23] =>[24,26] name[27,28] :[29,30] name[31,32] ;[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: ConditionalExpression[0,32]
      test: Identifier[0,1] name="a"
      consequent: ConditionalExpression[4,28]
        test: Identifier[4,5] name="b"
        consequent: CallExpression[8,19]
          callee: Identifier[8,13] name="async"
          arguments[0]: Identifier[14,15] name="x"
          arguments[1]: Identifier[17,18] name="x"
        alternate: ArrowFunctionExpression[22,28] expression
          params: Identifier[22,23] name="c"
          body: Identifier[27,28] name="d"
      alternate: Identifier[31,32] name="e"
```

## prints {"mode":"beautify"}: code

```
a ? b ? async(x, x) : (c) => d : e;
```

## prints {"mode":"minify"}: code

```
a?b?async(x,x):c=>d:e;
```

## prints {"mode":"copy"}: code

```
a ? b ? async(x, x) : c => d : e;

```
