## tokenizes: tokens

```
for[0,3] ([4,5] const[5,10] {[11,12] name[12,13] }[13,14] name[15,17] regexp[18,21|19,20]=/b/ )[21,22] {[23,24] }[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ForOfStatement[0,25]
    left: VariableDeclaration[5,14] kind="const"
      declarations: VariableDeclarator[11,14]
        id: ObjectPattern[11,14]
          properties: Property[12,13] shorthand kind="init"
            key: Identifier[12,13] name="a"
            value: Identifier[12,13] name="a"
    right: Literal[18,21] raw="/b/"
    body: BlockStatement[23,25]
```

## prints {"mode":"beautify"}: code

```
for (const { a } of /b/) {}
```

## prints {"mode":"minify"}: code

```
for(const{a}of/b/){}
```

## prints {"mode":"copy"}: code

```
for (const {a} of /b/) {}

```
