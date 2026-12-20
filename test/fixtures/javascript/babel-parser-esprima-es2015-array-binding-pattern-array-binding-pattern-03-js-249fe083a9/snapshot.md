## tokenizes: tokens

```
([0,1] [[1,2] name[2,3] ,[3,4] ...[4,7] name[7,8] ][8,9] )[9,10] =>[10,12] num[12,13] ;[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: ArrowFunctionExpression[0,13] expression
      params: ArrayPattern[1,9]
        elements[0]: Identifier[2,3] name="a"
        elements[1]: RestElement[4,8]
          argument: Identifier[7,8] name="b"
      body: Literal[12,13] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
([a, ...b]) => 0;
```

## prints {"mode":"minify"}: code

```
([a,...b])=>0;
```

## prints {"mode":"copy"}: code

```
([a,...b])=>0;

```
