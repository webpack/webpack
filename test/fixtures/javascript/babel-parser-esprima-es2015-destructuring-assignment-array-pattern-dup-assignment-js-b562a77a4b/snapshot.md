## tokenizes: tokens

```
[[0,1] name[1,2] ,[2,3] name[3,4] ,[4,5] ,[5,6] ...[6,9] name[9,10] ][10,11] =[11,12] num[12,13] ;[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: ArrayPattern[0,11]
        elements[0]: Identifier[1,2] name="a"
        elements[1]: Identifier[3,4] name="a"
        elements[2]: null
        elements[3]: RestElement[6,10]
          argument: Identifier[9,10] name="a"
      right: Literal[12,13] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
[a, a, , ...a] = 0;
```

## prints {"mode":"minify"}: code

```
[a,a,,...a]=0;
```

## prints {"mode":"copy"}: code

```
[a,a,,...a]=0;

```
