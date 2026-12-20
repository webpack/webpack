## tokenizes: tokens

```
([0,1] name[1,6] ,[6,7] name[8,14] )[14,15] =>[16,18] ([19,20] name[20,25] ,[25,26] name[27,33] )[33,34] ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,35]
    expression: ArrowFunctionExpression[0,34] expression
      params[0]: Identifier[1,6] name="first"
      params[1]: Identifier[8,14] name="second"
      body: SequenceExpression[20,33]
        expressions[0]: Identifier[20,25] name="first"
        expressions[1]: Identifier[27,33] name="second"
```

## prints {"mode":"beautify"}: code

```
(first, second) => (first, second);
```

## prints {"mode":"minify"}: code

```
(first,second)=>(first,second);
```
