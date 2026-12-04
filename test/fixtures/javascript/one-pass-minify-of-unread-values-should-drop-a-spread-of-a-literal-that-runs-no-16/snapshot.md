## tokenizes: tokens

```
[[0,1] ...[1,4] [[4,5] ,[5,6] num[6,7] ][7,8] ][8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: ArrayExpression[0,9]
      elements: SpreadElement[1,8]
        argument: ArrayExpression[4,8]
          elements[0]: null
          elements[1]: Literal[6,7] value=1 raw="1"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
[...[,1]];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
[...[,1]];
```
