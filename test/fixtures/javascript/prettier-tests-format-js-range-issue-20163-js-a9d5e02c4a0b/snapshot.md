## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] name[11,13] name[14,21] )[21,22] {[23,24] }[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ForOfStatement[0,25]
    left: VariableDeclaration[5,10] kind="var"
      declarations: VariableDeclarator[9,10]
        id: Identifier[9,10] name="f"
    right: Identifier[14,21] name="filters"
    body: BlockStatement[23,25]
```

## prints {"mode":"beautify"}: code

```
for (var f of filters) {}
```

## prints {"mode":"minify"}: code

```
for(var f of filters){}
```

## prints {"mode":"copy"}: code

```
for (var f of filters) {}

```
