## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] function[9,17] name[18,22] ([22,23] )[23,24] {[25,26] }[27,28] ;[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="script"
  body: VariableDeclaration[0,29] kind="var"
    declarations: VariableDeclarator[4,28]
      id: Identifier[4,6] name="hi"
      init: FunctionExpression[9,28]
        id: Identifier[18,22] name="eval"
        body: BlockStatement[25,28]
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (1:18)
```
