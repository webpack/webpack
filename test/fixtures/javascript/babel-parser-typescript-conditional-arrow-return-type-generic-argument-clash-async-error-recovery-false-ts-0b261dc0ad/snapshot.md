## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] ?[6,7] name[8,13] </>/<=/>=[13,14] name[14,15] </>/<=/>=[15,16] ([16,17] name[17,18] ,[18,19] name[20,21] )[21,22] :[22,23] name[24,25] =>[26,28] name[29,30] :[31,32] name[33,34] ;[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,35]
    expression: ConditionalExpression[0,34]
      test: Identifier[0,1] name="a"
      consequent: ConditionalExpression[4,30]
        test: Identifier[4,5] name="b"
        consequent: BinaryExpression[8,22] operator=">"
          left: BinaryExpression[8,15] operator="<"
            left: Identifier[8,13] name="async"
            right: Identifier[14,15] name="T"
          right: SequenceExpression[17,21]
            expressions[0]: Identifier[17,18] name="x"
            expressions[1]: Identifier[20,21] name="x"
        alternate: ArrowFunctionExpression[24,30] expression
          params: Identifier[24,25] name="U"
          body: Identifier[29,30] name="d"
      alternate: Identifier[33,34] name="e"
```

## prints {"mode":"beautify"}: code

```
a ? b ? async < T > (x, x) : (U) => d : e;
```

## prints {"mode":"minify"}: code

```
a?b?async<T>(x,x):U=>d:e;
```

## prints {"mode":"copy"}: code

```
a ? b ? async<T>(x, x): U => d : e;

```
