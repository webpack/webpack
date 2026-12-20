## tokenizes: tokens

```
[[0,1] name[1,2] ,[2,3] ...[4,7] name[7,8] ][8,9] =[10,11] name[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,13] operator="="
      left: ArrayPattern[0,9]
        elements[0]: Identifier[1,2] name="a"
        elements[1]: RestElement[4,8]
          argument: Identifier[7,8] name="b"
      right: Identifier[12,13] name="c"
```

## prints {"mode":"beautify"}: code

```
[a, ...b] = c;
```

## prints {"mode":"minify"}: code

```
[a,...b]=c;
```

## prints {"mode":"copy"}: code

```
[a, ...b] = c
```
