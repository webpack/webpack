## tokenizes: tokens

```
([0,1] name[1,6] )[6,7] =>[8,10] ([11,12] name[12,18] )[18,19] =>[20,22] ([23,24] name[24,29] ,[29,30] name[31,37] )[37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: ArrowFunctionExpression[0,38] expression
      params: Identifier[1,6] name="first"
      body: ArrowFunctionExpression[11,38] expression
        params: Identifier[12,18] name="second"
        body: SequenceExpression[24,37]
          expressions[0]: Identifier[24,29] name="first"
          expressions[1]: Identifier[31,37] name="second"
```

## prints {"mode":"beautify"}: code

```
(first) => (second) => (first, second);
```

## prints {"mode":"minify"}: code

```
first=>second=>(first,second);
```

## prints {"mode":"copy"}: code

```
(first) => (second) => (first, second);
```
