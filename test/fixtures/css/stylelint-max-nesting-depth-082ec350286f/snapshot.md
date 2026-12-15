## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,9|5,9] whitespace[9,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] at-keyword[14,19|15,19] whitespace[19,20] ident[20,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] ident[24,27] colon[27,28] whitespace[28,29] number[29,30]integer semicolon[30,31] whitespace[31,32] at-keyword[32,37|33,37] whitespace[37,38] ident[38,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,42] ident[42,48] colon[48,49] whitespace[49,50] number[50,51]integer semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] right-curly-bracket[54,55] right-curly-bracket[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,56] name="nest" name[5,9] block[12,56]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: Ident[10,11] value="b"
      prelude[2]: Whitespace[11,12] value=" "
      rules: AtRule[14,55] name="nest" name[15,19] block[22,55]
        prelude[0]: Whitespace[19,20] value=" "
        prelude[1]: Ident[20,21] value="c"
        prelude[2]: Whitespace[21,22] value=" "
        declarations: Declaration[24,30] name="top" name[24,27] value[29,30]
          value: Number[29,30] value=0 integer value[29,30]
        rules: AtRule[32,54] name="nest" name[33,37] block[40,54]
          prelude[0]: Whitespace[37,38] value=" "
          prelude[1]: Ident[38,39] value="d"
          prelude[2]: Whitespace[39,40] value=" "
          declarations: Declaration[42,51] name="bottom" name[42,48] value[50,51]
            value: Number[50,51] value=0 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
a {
  @nest b {
    @nest c {
      top: 0;
      @nest d {
        bottom: 0;
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{@nest b{@nest c{top:0;@nest d{bottom:0}}}}
```

## prints {"mode":"copy"}: code

```
a { @nest b { @nest c { top: 0; @nest d { bottom: 0; }}}}
```
