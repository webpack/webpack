## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] num[13,15] ,[15,16] name[17,26] =[27,28] num[29,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="script"
  body: VariableDeclaration[0,31] kind="const"
    declarations[0]: VariableDeclarator[6,15]
      id: Identifier[6,10] name="eval"
      init: Literal[13,15] value=42 raw="42"
    declarations[1]: VariableDeclarator[17,31]
      id: Identifier[17,26] name="arguments"
      init: Literal[29,31] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (1:6)
```
