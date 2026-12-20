## tokenizes: tokens

```
name[0,1] :[1,2] function[3,11] name[12,13] ([13,14] )[14,15] {[16,17] }[17,18] name[19,22] name[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="script"
  body[0]: LabeledStatement[0,18]
    label: Identifier[0,1] name="l"
    body: FunctionDeclaration[3,18]
      id: Identifier[12,13] name="f"
      body: BlockStatement[16,18]
  body[1]: VariableDeclaration[19,25] kind="let"
    declarations: VariableDeclarator[23,24]
      id: Identifier[23,24] name="f"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:3)
```
