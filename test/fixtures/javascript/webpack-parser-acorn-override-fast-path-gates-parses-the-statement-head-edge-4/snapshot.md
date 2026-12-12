## tokenizes: tokens

```
name[0,5] :[5,6] for[7,10] ([11,12] ;[12,13] ;[13,14] )[14,15] {[16,17] for[18,21] ([22,23] ;[23,24] ;[24,25] )[25,26] {[27,28] continue[29,37] name[38,43] ;[43,44] }[45,46] break[47,52] name[53,58] ;[58,59] }[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: LabeledStatement[0,61]
    label: Identifier[0,5] name="outer"
    body: ForStatement[7,61]
      body: BlockStatement[16,61]
        body[0]: ForStatement[18,46]
          body: BlockStatement[27,46]
            body: ContinueStatement[29,44]
              label: Identifier[38,43] name="outer"
        body[1]: BreakStatement[47,59]
          label: Identifier[53,58] name="outer"
```

## prints {"mode":"beautify"}: code

```
outer: for (;;) {
  for (;;) {
    continue outer;
  }
  break outer;
}
```

## prints {"mode":"minify"}: code

```
outer:for(;;){for(;;){continue outer}break outer}
```

## parses {"entry":"parse","options":{"ecmaVersion":"latest","sourceType":"script","comments":false,"allowHashBang":false,"allowReturnOutsideFunction":false,"ranges":true}}: estree

```
Program[0,61](body=[LabeledStatement[0,61](body=ForStatement[7,61](init=null test=null update=null body=BlockStatement[16,61](body=[ForStatement[18,46](init=null test=null update=null body=BlockStatement[27,46](body=[ContinueStatement[29,44](label=Identifier[38,43](name="outer"))])),BreakStatement[47,59](label=Identifier[53,58](name="outer"))])) label=Identifier[0,5](name="outer"))] sourceType="script")
```

## prints {"mode":"copy"}: code

```
outer: for (;;) { for (;;) { continue outer; } break outer; }
```
