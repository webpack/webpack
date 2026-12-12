## tokenizes: tokens

```
[[0,1] ...[1,4] [[4,5] ][5,6] ,[6,7] num[8,9] ][9,10] [[10,11] num[11,12] ][12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: MemberExpression[0,13] computed
      object: ArrayExpression[0,10]
        elements[0]: SpreadElement[1,6]
          argument: ArrayExpression[4,6]
        elements[1]: Literal[8,9] value=1 raw="1"
      property: Literal[11,12] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
[...[], 1][0];
```

## prints {"mode":"minify"}: code

```
[...[],1][0];
```

## prints {"mode":"copy"}: code

```
[...[], 1][0]
```
