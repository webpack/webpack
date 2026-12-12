## tokenizes: tokens

```
[[0,1] ([1,2] ([2,3] ([3,4] name[4,5] )[5,6] )[6,7] )[7,8] ][8,9] =[10,11] name[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: ArrayPattern[0,9]
        elements: Identifier[4,5] name="x"
      right: Identifier[12,13] name="t"
```

## prints {"mode":"beautify"}: code

```
[x] = t;
```

## prints {"mode":"minify"}: code

```
[x]=t;
```

## prints {"mode":"copy"}: code

```
[(((x)))] = t;
```
