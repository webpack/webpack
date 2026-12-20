## tokenizes: tokens

```
[[0,1] ([1,2] name[2,3] )[3,4] ][4,5] =[6,7] name[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: ArrayPattern[0,5]
        elements: Identifier[2,3] name="x"
      right: Identifier[8,9] name="t"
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
[(x)] = t;
```
