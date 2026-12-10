## tokenizes: tokens

```
([0,1] name[1,2] )[2,3] =>[4,6] name[7,8] *[9,10] name[11,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="script"
  body: ExpressionStatement[0,17]
    expression: ArrowFunctionExpression[0,16] expression
      params: Identifier[1,2] name="x"
      body: BinaryExpression[7,16] operator="*"
        left: Identifier[7,8] name="x"
        right: Identifier[11,16] name="yield"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:11)
```
