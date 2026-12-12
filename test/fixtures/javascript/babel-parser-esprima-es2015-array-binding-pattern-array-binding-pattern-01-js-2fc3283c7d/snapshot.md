## tokenizes: tokens

```
([0,1] [[1,2] name[2,3] ][3,4] )[4,5] =>[6,8] [[9,10] num[10,11] ][11,12] ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: ArrowFunctionExpression[0,12] expression
      params: ArrayPattern[1,4]
        elements: Identifier[2,3] name="a"
      body: ArrayExpression[9,12]
        elements: Literal[10,11] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
([a]) => [0];
```

## prints {"mode":"minify"}: code

```
([a])=>[0];
```

## prints {"mode":"copy"}: code

```
([a]) => [0];

```
