## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] [[9,10] name[10,14] ,[14,15] name[16,21] ][21,22] in[23,25] name[26,29] )[29,30] {[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ForInStatement[0,33]
    left: VariableDeclaration[5,22] kind="var"
      declarations: VariableDeclarator[9,22]
        id: ArrayPattern[9,22]
          elements[0]: Identifier[10,14] name="name"
          elements[1]: Identifier[16,21] name="value"
    right: Identifier[26,29] name="obj"
    body: BlockStatement[31,33]
```

## prints {"mode":"beautify"}: code

```
for (var [name, value] in obj) {}
```

## prints {"mode":"minify"}: code

```
for(var[name,value]in obj){}
```
