## tokenizes: tokens

```
[[0,1] name[1,2] ,[2,3] ...[4,7] [[7,8] name[8,9] ,[9,10] name[11,12] ][12,13] ][13,14] =[15,16] name[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,18] operator="="
      left: ArrayPattern[0,14]
        elements[0]: Identifier[1,2] name="a"
        elements[1]: RestElement[4,13]
          argument: ArrayPattern[7,13]
            elements[0]: Identifier[8,9] name="b"
            elements[1]: Identifier[11,12] name="c"
      right: Identifier[17,18] name="d"
```

## prints {"mode":"beautify"}: code

```
[a, ...[b, c]] = d;
```

## prints {"mode":"minify"}: code

```
[a,...[b,c]]=d;
```

## prints {"mode":"copy"}: code

```
[a, ...[b, c]] = d
```
