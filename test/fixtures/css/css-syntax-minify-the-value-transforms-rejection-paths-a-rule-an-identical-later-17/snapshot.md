## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] right-curly-bracket[28,29] at-keyword[29,35|30,35] whitespace[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,43] colon[43,44] dimension[44,47|44,45|45,47]integer right-curly-bracket[47,48] right-curly-bracket[48,49] at-keyword[49,55|50,55] whitespace[55,56] ident[56,57] left-curly-bracket[57,58] ident[58,59] left-curly-bracket[59,60] ident[60,63] colon[63,64] number[64,65]integer right-curly-bracket[65,66] right-curly-bracket[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: AtRule[0,68] name="media" name[1,6] block[10,68]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,29] name="layer" name[12,17] block[19,29]
      prelude[0]: Whitespace[17,18] value=" "
      prelude[1]: Ident[18,19] value="x"
      rules: QualifiedRule[20,28] block[21,28]
        prelude: Ident[20,21] value="a"
        declarations: Declaration[22,27] name="top" name[22,25] value[26,27]
          value: Number[26,27] value=0 integer value[26,27]
    rules[1]: AtRule[29,49] name="layer" name[30,35] block[37,49]
      prelude[0]: Whitespace[35,36] value=" "
      prelude[1]: Ident[36,37] value="y"
      rules: QualifiedRule[38,48] block[39,48]
        prelude: Ident[38,39] value="b"
        declarations: Declaration[40,47] name="top" name[40,43] value[44,47]
          value: Dimension[44,47] name="px" value=1 integer name[45,47] value[44,45]
    rules[2]: AtRule[49,67] name="layer" name[50,55] block[57,67]
      prelude[0]: Whitespace[55,56] value=" "
      prelude[1]: Ident[56,57] value="x"
      rules: QualifiedRule[58,66] block[59,66]
        prelude: Ident[58,59] value="a"
        declarations: Declaration[60,65] name="top" name[60,63] value[64,65]
          value: Number[64,65] value=0 integer value[64,65]
```

## prints {"mode":"beautify"}: code

```
@media all {
  @layer x {
    a {
      top: 0;
    }
  }
  @layer y {
    b {
      top: 1px;
    }
  }
  @layer x {
    a {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{@layer x{a{top:0}}@layer y{b{top:1px}}}
```

## prints {"mode":"copy"}: code

```
@media all{@layer x{a{top:0}}@layer y{b{top:1px}}@layer x{a{top:0}}}
```
