## tokenizes: tokens

```
[[0,1] ,[1,2] ,[2,3] ][3,4] =[4,5] num[5,6] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: AssignmentExpression[0,6] operator="="
      left: ArrayPattern[0,4]
        elements[0]: null
        elements[1]: null
      right: Literal[5,6] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
[, ,] = 0;
```

## prints {"mode":"minify"}: code

```
[,,]=0;
```

## prints {"mode":"copy"}: code

```
[,,]=0

```
