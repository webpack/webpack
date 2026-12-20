## tokenizes: tokens

```
name[0,5] =>[6,8] {[9,10] }[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="script"
  body: ExpressionStatement[0,12]
    expression: ArrowFunctionExpression[0,11]
      params: Identifier[0,5] name="yield"
      body: BlockStatement[9,11]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:0)
```
