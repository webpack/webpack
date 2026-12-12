## tokenizes: tokens

```
([0,1] ...[1,4] [[4,5] name[5,6] ][6,7] )[7,8] =>[9,11] num[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: ArrowFunctionExpression[0,13] expression
      params: RestElement[1,7]
        argument: ArrayPattern[4,7]
          elements: Identifier[5,6] name="a"
      body: Literal[12,13] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
(...[a]) => 0;
```

## prints {"mode":"minify"}: code

```
(...[a])=>0;
```

## prints {"mode":"copy"}: code

```
(...[a]) => 0
```
