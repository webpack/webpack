## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] ([5,6] name[6,7] +/-[8,9] name[10,11] )[11,12] ,[12,13] name[14,15] ][15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,16]
        elements[0]: BinaryExpression[6,11] operator="+"
          left: Identifier[6,7] name="a"
          right: Identifier[10,11] name="b"
        elements[1]: Identifier[14,15] name="c"
```

## prints {"mode":"beautify"}: code

```
x = [a + b, c];
```

## prints {"mode":"minify"}: code

```
x=[a+b,c];
```

## prints {"mode":"copy"}: code

```
x = [(a + b), c];
```
