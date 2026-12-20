## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ,[5,6] name[7,8] =[9,10] name[11,12] ,[12,13] name[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: SequenceExpression[0,15]
      expressions[0]: AssignmentExpression[0,5] operator="="
        left: Identifier[0,1] name="x"
        right: Identifier[4,5] name="a"
      expressions[1]: AssignmentExpression[7,12] operator="="
        left: Identifier[7,8] name="b"
        right: Identifier[11,12] name="c"
      expressions[2]: Identifier[14,15] name="d"
```

## prints {"mode":"beautify"}: code

```
x = a, b = c, d;
```

## prints {"mode":"minify"}: code

```
x=a,b=c,d;
```
