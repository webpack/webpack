## tokenizes: tokens

```
const[0,5] {[6,7] name[8,17] }[18,19] =[20,21] name[22,25] ([25,26] )[26,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="script"
  body: VariableDeclaration[0,28] kind="const"
    declarations: VariableDeclarator[6,27]
      id: ObjectPattern[6,19]
        properties: Property[8,17] shorthand kind="init"
          key: Identifier[8,17] name="arguments"
          value: Identifier[8,17] name="arguments"
      init: CallExpression[22,27]
        callee: Identifier[22,25] name="foo"
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (1:8)
```
