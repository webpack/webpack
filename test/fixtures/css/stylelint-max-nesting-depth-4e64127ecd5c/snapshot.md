## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] ident[31,34] colon[34,35] whitespace[35,36] number[36,37]integer semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] right-curly-bracket[40,41] right-curly-bracket[41,42] right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="media" name[1,6] block[13,44]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,43] block[17,43]
      prelude[0]: Ident[15,16] value="a"
      prelude[1]: Whitespace[16,17] value=" "
      rules: QualifiedRule[19,42] block[21,42]
        prelude[0]: Ident[19,20] value="b"
        prelude[1]: Whitespace[20,21] value=" "
        rules: QualifiedRule[23,41] block[25,41]
          prelude[0]: Ident[23,24] value="c"
          prelude[1]: Whitespace[24,25] value=" "
          rules: QualifiedRule[27,40] block[29,40]
            prelude[0]: Ident[27,28] value="d"
            prelude[1]: Whitespace[28,29] value=" "
            declarations: Declaration[31,37] name="top" name[31,34] value[36,37]
              value: Number[36,37] value=0 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    b {
      c {
        d {
          top: 0;
        }
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{a{b{c{d{top:0}}}}}
```

## prints {"mode":"copy"}: code

```
@media print { a { b { c { d { top: 0; }}}}}
```
