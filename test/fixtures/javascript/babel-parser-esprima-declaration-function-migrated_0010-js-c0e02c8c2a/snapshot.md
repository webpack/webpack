## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] function[9,17] name[18,27] ([27,28] )[28,29] {[30,31] }[32,33] ;[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="script"
  body: VariableDeclaration[0,34] kind="var"
    declarations: VariableDeclarator[4,33]
      id: Identifier[4,6] name="hi"
      init: FunctionExpression[9,33]
        id: Identifier[18,27] name="arguments"
        body: BlockStatement[30,33]
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (1:18)
```
