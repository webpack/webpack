## tokenizes: tokens

```
name[0,1] :[1,2] for[3,6] ([7,8] ;[8,9] ;[9,10] )[10,11] {[12,13] break[14,19] name[20,21] ;[21,22] }[23,24] name[25,26] :[26,27] while[28,33] ([34,35] num[35,36] )[36,37] {[38,39] continue[40,48] name[49,50] ;[50,51] }[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body[0]: LabeledStatement[0,24]
    label: Identifier[0,1] name="q"
    body: ForStatement[3,24]
      body: BlockStatement[12,24]
        body: BreakStatement[14,22]
          label: Identifier[20,21] name="q"
  body[1]: LabeledStatement[25,53]
    label: Identifier[25,26] name="r"
    body: WhileStatement[28,53]
      test: Literal[35,36] value=1 raw="1"
      body: BlockStatement[38,53]
        body: ContinueStatement[40,51]
          label: Identifier[49,50] name="r"
```

## prints {"mode":"beautify"}: code

```
q: for (;;) {
  break q;
}
r: while (1) {
  continue r;
}
```

## prints {"mode":"minify"}: code

```
q:for(;;){break q}r:while(1){continue r}
```

## prints {"mode":"copy"}: code

```
q: for (;;) { break q; } r: while (1) { continue r; }
```
