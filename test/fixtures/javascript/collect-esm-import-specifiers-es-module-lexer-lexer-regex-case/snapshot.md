## tokenizes: tokens

```
for[0,3] ([3,4] name[4,7] name[8,9] name[10,12] regexp[12,21|13,19|20,21]=/[0-9]+/g .[21,22] name[22,26] ([26,27] name[27,28] )[28,29] )[29,30] {[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ForOfStatement[0,32]
    left: VariableDeclaration[4,9] kind="let"
      declarations: VariableDeclarator[8,9]
        id: Identifier[8,9] name="t"
    right: CallExpression[12,29]
      callee: MemberExpression[12,26]
        object: Literal[12,21] raw="/[0-9]+/g"
        property: Identifier[22,26] name="exec"
      arguments: Identifier[27,28] name="e"
    body: BlockStatement[30,32]
```

## prints {"mode":"beautify"}: code

```
for (let t of /[0-9]+/g.exec(e)) {}
```

## prints {"mode":"minify"}: code

```
for(let t of/[0-9]+/g.exec(e)){}
```

## prints {"mode":"copy"}: code

```
for(let t of/[0-9]+/g.exec(e)){}
```
