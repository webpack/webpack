## tokenizes: tokens

```
const[0,5] {[6,7] name[8,14] }[15,16] =[17,18] name[19,22] ([22,23] )[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="script"
  body: VariableDeclaration[0,25] kind="const"
    declarations: VariableDeclarator[6,24]
      id: ObjectPattern[6,16]
        properties: Property[8,14] shorthand kind="init"
          key: Identifier[8,14] name="public"
          value: Identifier[8,14] name="public"
      init: CallExpression[19,24]
        callee: Identifier[19,22] name="foo"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'public' is reserved (1:8)
```
