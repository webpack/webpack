## tokenizes: tokens

```
[[0,1] name[1,2] ,[2,3] name[4,5] ,[5,6] ][6,7] =[8,9] name[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: ArrayPattern[0,7]
        elements[0]: Identifier[1,2] name="a"
        elements[1]: Identifier[4,5] name="b"
      right: Identifier[10,11] name="c"
```

## prints {"mode":"beautify"}: code

```
[a, b] = c;
```

## prints {"mode":"minify"}: code

```
[a,b]=c;
```

## prints {"mode":"copy"}: code

```
[a, b,] = c;
```
