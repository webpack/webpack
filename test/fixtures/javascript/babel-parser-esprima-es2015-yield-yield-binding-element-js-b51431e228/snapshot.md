## tokenizes: tokens

```
var[0,3] {[4,5] name[6,7] :[7,8] name[9,14] }[15,16] =[17,18] name[19,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="script"
  body: VariableDeclaration[0,23] kind="var"
    declarations: VariableDeclarator[4,22]
      id: ObjectPattern[4,16]
        properties: Property[6,14] kind="init"
          key: Identifier[6,7] name="x"
          value: Identifier[9,14] name="yield"
      init: Identifier[19,22] name="foo"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:9)
```
