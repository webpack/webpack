## tokenizes: tokens

```
[[0,1] name[1,2] ,[2,3] ,[3,4] ][4,5] =[6,7] num[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,9] operator="="
      left: ArrayPattern[0,5]
        elements[0]: Identifier[1,2] name="x"
        elements[1]: null
      right: Literal[8,9] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
[x, ,] = 1;
```

## prints {"mode":"minify"}: code

```
[x,,]=1;
```

## prints {"mode":"copy"}: code

```
[x,,] = 1
```
