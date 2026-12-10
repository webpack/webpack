## tokenizes: tokens

```
name[0,1] :[1,2] function[3,11] name[12,13] ([13,14] )[14,15] {[16,17] }[17,18] regexp[19,23|20,22]=/re/ ;[23,24] {[25,26] function[27,35] name[36,37] ([37,38] )[38,39] {[40,41] }[41,42] regexp[43,47|44,46]=/re/ }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="script"
  body[0]: LabeledStatement[0,18]
    label: Identifier[0,1] name="a"
    body: FunctionDeclaration[3,18]
      id: Identifier[12,13] name="f"
      body: BlockStatement[16,18]
  body[1]: ExpressionStatement[19,24]
    expression: Literal[19,23] raw="/re/"
  body[2]: BlockStatement[25,49]
    body[0]: FunctionDeclaration[27,42]
      id: Identifier[36,37] name="g"
      body: BlockStatement[40,42]
    body[1]: ExpressionStatement[43,47]
      expression: Literal[43,47] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:3)
```
