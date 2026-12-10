## tokenizes: tokens

```
([0,1] name[1,2] =[3,4] name[5,10] )[10,11] =>[12,14] {[15,16] }[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="script"
  body: ExpressionStatement[0,17]
    expression: ArrowFunctionExpression[0,17]
      params: AssignmentPattern[1,10]
        left: Identifier[1,2] name="x"
        right: Identifier[5,10] name="yield"
      body: BlockStatement[15,17]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:5)
```
