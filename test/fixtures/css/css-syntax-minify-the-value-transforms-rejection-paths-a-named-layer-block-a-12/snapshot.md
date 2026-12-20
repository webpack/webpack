## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] right-curly-bracket[28,29] delim[29,30] ident[30,31] left-curly-bracket[31,32] at-keyword[32,38|33,38] whitespace[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,46] colon[46,47] number[47,48]integer right-curly-bracket[48,49] right-curly-bracket[49,50] right-curly-bracket[50,51] at-keyword[51,57|52,57] whitespace[57,58] ident[58,59] left-curly-bracket[59,60] ident[60,61] left-curly-bracket[61,62] ident[62,65] colon[65,66] number[66,67]integer right-curly-bracket[67,68] right-curly-bracket[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: AtRule[0,70] name="media" name[1,6] block[10,70]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,29] name="layer" name[12,17] block[19,29]
      prelude[0]: Whitespace[17,18] value=" "
      prelude[1]: Ident[18,19] value="a"
      rules: QualifiedRule[20,28] block[21,28]
        prelude: Ident[20,21] value="i"
        declarations: Declaration[22,27] name="top" name[22,25] value[26,27]
          value: Number[26,27] value=0 integer value[26,27]
    rules[1]: QualifiedRule[29,51] block[31,51]
      prelude[0]: Delim[29,30] value="."
      prelude[1]: Ident[30,31] value="x"
      rules: AtRule[32,50] name="layer" name[33,38] block[40,50]
        prelude[0]: Whitespace[38,39] value=" "
        prelude[1]: Ident[39,40] value="a"
        rules: QualifiedRule[41,49] block[42,49]
          prelude: Ident[41,42] value="j"
          declarations: Declaration[43,48] name="top" name[43,46] value[47,48]
            value: Number[47,48] value=0 integer value[47,48]
    rules[2]: AtRule[51,69] name="layer" name[52,57] block[59,69]
      prelude[0]: Whitespace[57,58] value=" "
      prelude[1]: Ident[58,59] value="a"
      rules: QualifiedRule[60,68] block[61,68]
        prelude: Ident[60,61] value="k"
        declarations: Declaration[62,67] name="top" name[62,65] value[66,67]
          value: Number[66,67] value=0 integer value[66,67]
```

## prints {"mode":"beautify"}: code

```
@media all {
  @layer a {
    i {
      top: 0;
    }
  }
  .x {
    @layer a {
      j {
        top: 0;
      }
    }
  }
  @layer a {
    k {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{@layer a{i{top:0}}.x{@layer a{j{top:0}}}@layer a{k{top:0}}}
```

## prints {"mode":"copy"}: code

```
@media all{@layer a{i{top:0}}.x{@layer a{j{top:0}}}@layer a{k{top:0}}}
```
