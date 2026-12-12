## tokenizes: tokens

```
name[0,3] :[3,4] for[5,8] ([9,10] ;[10,11] ;[11,12] )[12,13] {[14,15] name[16,21] :[21,22] for[23,26] ([27,28] ;[28,29] ;[29,30] )[30,31] {[32,33] continue[34,42] name[43,46] ;[46,47] }[48,49] break[50,55] name[56,59] ;[59,60] }[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: LabeledStatement[0,62]
    label: Identifier[0,3] name="lbl"
    body: ForStatement[5,62]
      body: BlockStatement[14,62]
        body[0]: LabeledStatement[16,49]
          label: Identifier[16,21] name="inner"
          body: ForStatement[23,49]
            body: BlockStatement[32,49]
              body: ContinueStatement[34,47]
                label: Identifier[43,46] name="lbl"
        body[1]: BreakStatement[50,60]
          label: Identifier[56,59] name="lbl"
```

## prints {"mode":"beautify"}: code

```
lbl: for (;;) {
  inner: for (;;) {
    continue lbl;
  }
  break lbl;
}
```

## prints {"mode":"minify"}: code

```
lbl:for(;;){inner:for(;;){continue lbl}break lbl}
```

## prints {"mode":"copy"}: code

```
lbl: for (;;) { inner: for (;;) { continue lbl; } break lbl; }
```
