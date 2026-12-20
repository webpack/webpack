## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] =[9,10] name[11,16] )[16,17] =>[18,20] name[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="script"
  body: ExpressionStatement[0,22]
    expression: ArrowFunctionExpression[0,22] expression async
      params: AssignmentPattern[7,16]
        left: Identifier[7,8] name="a"
        right: Identifier[11,16] name="yield"
      body: Identifier[21,22] name="a"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:11)
```
