## tokenizes: tokens

```
name[0,7] =[7,8] name[8,9] ;[9,10] name[10,16] =[16,17] name[17,18] ;[18,19] name[19,20] =[20,21] [[21,22] name[22,29] ([29,30] name[30,31] )[31,32] ,[32,33] name[33,39] ([39,40] num[40,41] )[41,42] ][42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,7] name="Boolean"
      right: Identifier[8,9] name="f"
  body[1]: ExpressionStatement[10,19]
    expression: AssignmentExpression[10,18] operator="="
      left: Identifier[10,16] name="Number"
      right: Identifier[17,18] name="g"
  body[2]: ExpressionStatement[19,43]
    expression: AssignmentExpression[19,43] operator="="
      left: Identifier[19,20] name="a"
      right: ArrayExpression[21,43]
        elements[0]: CallExpression[22,32]
          callee: Identifier[22,29] name="Boolean"
          arguments: Identifier[30,31] name="b"
        elements[1]: CallExpression[33,42]
          callee: Identifier[33,39] name="Number"
          arguments: Literal[40,41] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Boolean = f;
Number = g;
a = [Boolean(b), Number(1)];
```

## prints {"mode":"minify"}: code

```
Boolean=f;Number=g;a=[Boolean(b),Number(1)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"some"}}: code

```
Boolean=f,Number=g,a=[Boolean(b),Number(1)];
```

## prints {"mode":"copy"}: code

```
Boolean=f;Number=g;a=[Boolean(b),Number(1)]
```
