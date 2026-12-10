## tokenizes: tokens

```
([0,1] [[1,2] ...[2,5] [[5,6] name[6,7] ][7,8] ][8,9] )[9,10] =>[11,13] num[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ArrowFunctionExpression[0,15] expression
      params: ArrayPattern[1,9]
        elements: RestElement[2,8]
          argument: ArrayPattern[5,8]
            elements: Identifier[6,7] name="a"
      body: Literal[14,15] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
([...[a]]) => 1;
```

## prints {"mode":"minify"}: code

```
([...[a]])=>1;
```
