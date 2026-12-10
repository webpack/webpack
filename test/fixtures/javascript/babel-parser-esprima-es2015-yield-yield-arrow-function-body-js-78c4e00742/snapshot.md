## tokenizes: tokens

```
([0,1] name[1,2] )[2,3] =>[4,6] {[7,8] name[9,14] +/-[15,16] name[17,18] }[19,20] ;[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="script"
  body: ExpressionStatement[0,21]
    expression: ArrowFunctionExpression[0,20]
      params: Identifier[1,2] name="z"
      body: BlockStatement[7,20]
        body: ExpressionStatement[9,18]
          expression: BinaryExpression[9,18] operator="+"
            left: Identifier[9,14] name="yield"
            right: Identifier[17,18] name="z"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:9)
```
