## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] {[9,10] name[10,11] }[11,12] name[13,15] regexp[16,19|17,18]=/b/ )[19,20] {[21,22] }[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ForOfStatement[0,23]
    left: VariableDeclaration[5,12] kind="let"
      declarations: VariableDeclarator[9,12]
        id: ObjectPattern[9,12]
          properties: Property[10,11] shorthand kind="init"
            key: Identifier[10,11] name="a"
            value: Identifier[10,11] name="a"
    right: Literal[16,19] raw="/b/"
    body: BlockStatement[21,23]
```

## prints {"mode":"beautify"}: code

```
for (let { a } of /b/) {}
```

## prints {"mode":"minify"}: code

```
for(let{a}of/b/){}
```

## prints {"mode":"copy"}: code

```
for (let {a} of /b/) {}

```
