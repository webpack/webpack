## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] in[11,13] name[14,17] )[17,18] {[19,20] }[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ForInStatement[0,21]
    left: VariableDeclaration[5,10] kind="var"
      declarations: VariableDeclarator[9,10]
        id: Identifier[9,10] name="x"
    right: Identifier[14,17] name="obj"
    body: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
for (var x in obj) {}
```

## prints {"mode":"minify"}: code

```
for(var x in obj){}
```

## prints {"mode":"copy"}: code

```
for (var x in obj) {}

```
