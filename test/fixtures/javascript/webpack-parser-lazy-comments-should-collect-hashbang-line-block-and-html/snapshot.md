## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! comment[20,27|22,27|20,22]// const[28,33] name[34,35] =[36,37] comment[38,49|40,47|38,40]/* num[50,51] ;[51,52] comment[53,62|57,62|53,57]<!-- end=63
```

## parses: tree

```
Program[0,63] sourceType="script"
  body: VariableDeclaration[28,52] kind="const"
    declarations: VariableDeclarator[34,51]
      id: Identifier[34,35] name="x"
      init: Literal[50,51] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (3:25)
```
