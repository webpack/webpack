## tokenizes: tokens

```
([0,1] [[1,2] ,[2,3] ,[3,4] ][4,5] )[5,6] =>[6,8] num[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: ArrowFunctionExpression[0,9] expression
      params: ArrayPattern[1,5]
        elements[0]: null
        elements[1]: null
      body: Literal[8,9] value=0 raw="0"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
([,,])=>0;
```
