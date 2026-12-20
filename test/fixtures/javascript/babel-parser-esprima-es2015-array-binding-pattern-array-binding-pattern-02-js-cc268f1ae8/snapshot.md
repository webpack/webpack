## tokenizes: tokens

```
([0,1] [[1,2] name[2,3] ,[3,4] name[4,5] ][5,6] )[6,7] =>[7,9] num[9,10] ;[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: ArrowFunctionExpression[0,10] expression
      params: ArrayPattern[1,6]
        elements[0]: Identifier[2,3] name="a"
        elements[1]: Identifier[4,5] name="b"
      body: Literal[9,10] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
([a, b]) => 0;
```

## prints {"mode":"minify"}: code

```
([a,b])=>0;
```

## prints {"mode":"copy"}: code

```
([a,b])=>0;

```
