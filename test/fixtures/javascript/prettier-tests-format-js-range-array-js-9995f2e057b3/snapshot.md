## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] ,[6,7] ,[8,9] ,[9,10] ,[10,11] ,[11,12] ,[14,15] ,[17,18] name[19,20] ,[20,21] ][22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,23] operator="="
      left: Identifier[0,1] name="a"
      right: ArrayExpression[4,23]
        elements[0]: null
        elements[1]: null
        elements[2]: null
        elements[3]: null
        elements[4]: null
        elements[5]: null
        elements[6]: null
        elements[7]: Identifier[19,20] name="a"
```

## prints {"mode":"beautify"}: code

```
a = [, , , , , , , a];
```

## prints {"mode":"minify"}: code

```
a=[,,,,,,,a];
```

## prints {"mode":"copy"}: code

```
a = [
,
,,,,

,

,
a,
]
```
