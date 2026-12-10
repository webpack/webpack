## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] ,[5,6] name[7,8] ,[8,9] ,[10,11] name[12,13] ][13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,14]
        elements[0]: null
        elements[1]: Identifier[7,8] name="a"
        elements[2]: null
        elements[3]: Identifier[12,13] name="b"
```

## prints {"mode":"beautify"}: code

```
x = [ , a, , b ];
```

## prints {"mode":"minify"}: code

```
x=[,a,,b];
```
