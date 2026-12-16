## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] ?[6,7] ([8,9] name[9,10] ,[10,11] name[12,13] )[13,14] :[15,16] name[17,18] =>[19,21] name[22,23] :[24,25] name[26,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: ConditionalExpression[0,27]
      test: Identifier[0,1] name="a"
      consequent: ConditionalExpression[4,23]
        test: Identifier[4,5] name="b"
        consequent: SequenceExpression[9,13]
          expressions[0]: Identifier[9,10] name="x"
          expressions[1]: Identifier[12,13] name="x"
        alternate: ArrowFunctionExpression[17,23] expression
          params: Identifier[17,18] name="c"
          body: Identifier[22,23] name="d"
      alternate: Identifier[26,27] name="e"
```

## prints {"mode":"beautify"}: code

```
a ? b ? (x, x) : (c) => d : e;
```

## prints {"mode":"minify"}: code

```
a?b?(x,x):c=>d:e;
```

## prints {"mode":"copy"}: code

```
a ? b ? (x, x) : c => d : e;

```
