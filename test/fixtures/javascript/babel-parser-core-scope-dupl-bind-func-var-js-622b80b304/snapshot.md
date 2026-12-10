## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] }[16,17] var[18,21] name[22,25] =[26,27] num[28,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="script"
  body[0]: FunctionDeclaration[0,17]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,17]
  body[1]: VariableDeclaration[18,30] kind="var"
    declarations: VariableDeclarator[22,29]
      id: Identifier[22,25] name="foo"
      init: Literal[28,29] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'foo' has already been declared (2:4)
```
