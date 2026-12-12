## tokenizes: tokens

```
name[0,5] :[5,6] for[7,10] ([11,12] const[12,17] name[18,19] name[20,22] name[23,24] )[24,25] {[26,27] name[28,33] :[33,34] for[35,38] ([39,40] const[40,45] name[46,47] name[48,50] name[51,52] )[52,53] {[54,55] continue[56,64] name[65,70] ;[70,71] break[72,77] name[78,83] ;[83,84] }[85,86] }[87,88] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body: LabeledStatement[0,88]
    label: Identifier[0,5] name="outer"
    body: ForOfStatement[7,88]
      left: VariableDeclaration[12,19] kind="const"
        declarations: VariableDeclarator[18,19]
          id: Identifier[18,19] name="a"
      right: Identifier[23,24] name="b"
      body: BlockStatement[26,88]
        body: LabeledStatement[28,86]
          label: Identifier[28,33] name="inner"
          body: ForOfStatement[35,86]
            left: VariableDeclaration[40,47] kind="const"
              declarations: VariableDeclarator[46,47]
                id: Identifier[46,47] name="c"
            right: Identifier[51,52] name="d"
            body: BlockStatement[54,86]
              body[0]: ContinueStatement[56,71]
                label: Identifier[65,70] name="outer"
              body[1]: BreakStatement[72,84]
                label: Identifier[78,83] name="inner"
```

## prints {"mode":"beautify"}: code

```
outer: for (const a of b) {
  inner: for (const c of d) {
    continue outer;
    break inner;
  }
}
```

## prints {"mode":"minify"}: code

```
outer:for(const a of b){inner:for(const c of d){continue outer;break inner}}
```

## prints {"mode":"copy"}: code

```
outer: for (const a of b) { inner: for (const c of d) { continue outer; break inner; } }
```
