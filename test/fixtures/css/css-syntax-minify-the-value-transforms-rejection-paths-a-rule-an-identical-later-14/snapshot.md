## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,21|12,21] whitespace[21,22] ident[22,23] whitespace[23,24] url[24,30|28,29] semicolon[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,36] colon[36,37] number[37,38]integer right-curly-bracket[38,39] at-keyword[39,49|40,49] whitespace[49,50] ident[50,51] whitespace[51,52] url[52,58|56,57] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: AtRule[0,59] name="media" name[1,6] block[10,59]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,30] name="namespace" name[12,21]
      prelude[0]: Whitespace[21,22] value=" "
      prelude[1]: Ident[22,23] value="x"
      prelude[2]: Whitespace[23,24] value=" "
      prelude[3]: Url[24,30] value="u" value[28,29]
    rules[1]: QualifiedRule[31,39] block[32,39]
      prelude: Ident[31,32] value="b"
      declarations: Declaration[33,38] name="top" name[33,36] value[37,38]
        value: Number[37,38] value=0 integer value[37,38]
    rules[2]: AtRule[39,58] name="namespace" name[40,49]
      prelude[0]: Whitespace[49,50] value=" "
      prelude[1]: Ident[50,51] value="x"
      prelude[2]: Whitespace[51,52] value=" "
      prelude[3]: Url[52,58] value="u" value[56,57]
```

## prints {"mode":"beautify"}: code

```
@media all {
  @namespace x url(u);
  b {
    top: 0;
  }
  @namespace x url(u);
}

```

## prints {"mode":"minify"}: code

```
@media all{@namespace x url(u);b{top:0}@namespace x url(u)}
```

## prints {"mode":"copy"}: code

```
@media all{@namespace x url(u);b{top:0}@namespace x url(u)}
```
