## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] name[10,15] )[15,16] {[17,18] }[18,19] )[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="script"
  body: ExpressionStatement[0,20]
    expression: FunctionExpression[1,19]
      params: Identifier[10,15] name="yield"
      body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:10)
```
