## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,11|5,11] whitespace[11,12] ident[12,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] ident[24,27] colon[27,28] whitespace[28,29] number[29,30]integer semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,34] name="import" name[5,11] block[18,34]
      prelude[0]: Whitespace[11,12] value=" "
      prelude[1]: Ident[12,17] value="print"
      prelude[2]: Whitespace[17,18] value=" "
      rules: QualifiedRule[20,33] block[22,33]
        prelude[0]: Ident[20,21] value="b"
        prelude[1]: Whitespace[21,22] value=" "
        declarations: Declaration[24,30] name="top" name[24,27] value[29,30]
          value: Number[29,30] value=0 integer value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  @import print {
    b {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{@import print{b{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { @import print { b { top: 0; }}}
```
