## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] name[15,20] *[20,21] num[22,24] }[25,26] )[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="script"
  body: ExpressionStatement[0,27]
    expression: FunctionExpression[1,26]
      body: BlockStatement[13,26]
        body: ExpressionStatement[15,24]
          expression: BinaryExpression[15,24] operator="*"
            left: Identifier[15,20] name="yield"
            right: Literal[22,24] value=10 raw="10"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:15)
```
