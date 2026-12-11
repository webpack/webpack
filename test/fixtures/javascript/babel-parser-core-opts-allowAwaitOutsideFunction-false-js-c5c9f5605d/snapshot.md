## tokenizes: tokens

```
for[0,3] name[4,9] ([10,11] const[11,16] name[17,18] name[19,21] name[22,29] )[29,30] {[31,32] }[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ForOfStatement[0,33] await
    left: VariableDeclaration[11,18] kind="const"
      declarations: VariableDeclarator[17,18]
        id: Identifier[17,18] name="i"
    right: Identifier[22,29] name="imports"
    body: BlockStatement[31,33]
```

## prints {"mode":"beautify"}: code

```
for await (const i of imports) {}
```

## prints {"mode":"minify"}: code

```
for await(const i of imports){}
```

## prints {"mode":"copy"}: code

```
for await (const i of imports) {}

```
