## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] var[19,22] name[23,26] =[27,28] num[29,30] ;[30,31] delete[34,40] name[41,44] ;[44,45] }[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="script"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,46]
      body[0]: VariableDeclaration[19,31] kind="var"
        declarations: VariableDeclarator[23,30]
          id: Identifier[23,26] name="bar"
          init: Literal[29,30] value=1 raw="1"
      body[1]: ExpressionStatement[34,45]
        expression: UnaryExpression[34,44] prefix operator="delete"
          argument: Identifier[41,44] name="bar"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (3:2)
```
