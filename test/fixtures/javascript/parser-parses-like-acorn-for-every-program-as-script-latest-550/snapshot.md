## tokenizes: tokens

```
name[0,1] :[1,2] name[3,4] :[4,5] while[6,11] ([12,13] num[13,14] )[14,15] {[16,17] break[18,23] name[24,25] ;[25,26] continue[27,35] name[36,37] ;[37,38] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: LabeledStatement[0,40]
    label: Identifier[0,1] name="a"
    body: LabeledStatement[3,40]
      label: Identifier[3,4] name="b"
      body: WhileStatement[6,40]
        test: Literal[13,14] value=1 raw="1"
        body: BlockStatement[16,40]
          body[0]: BreakStatement[18,26]
            label: Identifier[24,25] name="a"
          body[1]: ContinueStatement[27,38]
            label: Identifier[36,37] name="b"
```

## prints {"mode":"beautify"}: code

```
a: b: while (1) {
  break a;
  continue b;
}
```

## prints {"mode":"minify"}: code

```
a:b:while(1){break a;continue b}
```

## prints {"mode":"copy"}: code

```
a: b: while (1) { break a; continue b; }
```
