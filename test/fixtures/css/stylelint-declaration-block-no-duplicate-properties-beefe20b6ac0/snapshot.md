## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,15] colon[15,16] whitespace[16,17] url[17,30|21,29] semicolon[30,31] whitespace[31,32] ident[32,35] colon[35,36] whitespace[36,37] url[37,51|41,50] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="fontface" name[1,9] block[10,53]
    prelude: Whitespace[9,10] value=" "
    declarations[0]: Declaration[12,30] name="SRC" name[12,15] value[17,30]
      value: Url[17,30] value="font.eof" value[21,29]
    declarations[1]: Declaration[32,52] name="SRC" name[32,35] value[37,51]
      value: Url[37,51] value="font.woff" value[41,50]
```

## prints {"mode":"beautify"}: code

```
@fontface {
  src: url(font.eof);
  src: url(font.woff);
}

```

## prints {"mode":"minify"}: code

```
@fontface{src:url(font.eof);src:url(font.woff)}
```

## prints {"mode":"copy"}: code

```
@fontface { SRC: url(font.eof); SRC: url(font.woff) }
```
