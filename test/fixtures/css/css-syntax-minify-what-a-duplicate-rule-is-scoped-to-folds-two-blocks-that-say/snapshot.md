## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] at-keyword[13,22|14,22] whitespace[22,23] left-parenthesis[23,24] ident[24,25] colon[25,26] ident[26,27] right-parenthesis[27,28] left-curly-bracket[28,29] delim[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,37] colon[37,38] ident[38,41] right-curly-bracket[41,42] right-curly-bracket[42,43] right-curly-bracket[43,44] at-keyword[44,50|45,50] whitespace[50,51] ident[51,56] left-curly-bracket[56,57] at-keyword[57,66|58,66] whitespace[66,67] left-parenthesis[67,68] ident[68,69] colon[69,70] ident[70,71] right-parenthesis[71,72] left-curly-bracket[72,73] delim[73,74] ident[74,75] left-curly-bracket[75,76] ident[76,81] colon[81,82] ident[82,85] right-curly-bracket[85,86] right-curly-bracket[86,87] right-curly-bracket[87,88] end=88
```

## parses: tree

```
Stylesheet[0,88]
  rules[0]: AtRule[0,44] name="media" name[1,6] block[12,44]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: AtRule[13,43] name="supports" name[14,22] block[28,43]
      prelude[0]: Whitespace[22,23] value=" "
      prelude[1]: SimpleBlock[23,28] value="("
        value[0]: Ident[24,25] value="a"
        value[1]: Colon[25,26] value=":"
        value[2]: Ident[26,27] value="b"
      rules: QualifiedRule[29,42] block[31,42]
        prelude[0]: Delim[29,30] value="."
        prelude[1]: Ident[30,31] value="a"
        declarations: Declaration[32,41] name="color" name[32,37] value[38,41]
          value: Ident[38,41] value="red"
  rules[1]: AtRule[44,88] name="media" name[45,50] block[56,88]
    prelude[0]: Whitespace[50,51] value=" "
    prelude[1]: Ident[51,56] value="print"
    rules: AtRule[57,87] name="supports" name[58,66] block[72,87]
      prelude[0]: Whitespace[66,67] value=" "
      prelude[1]: SimpleBlock[67,72] value="("
        value[0]: Ident[68,69] value="a"
        value[1]: Colon[69,70] value=":"
        value[2]: Ident[70,71] value="b"
      rules: QualifiedRule[73,86] block[75,86]
        prelude[0]: Delim[73,74] value="."
        prelude[1]: Ident[74,75] value="a"
        declarations: Declaration[76,85] name="color" name[76,81] value[82,85]
          value: Ident[82,85] value="red"
```

## prints {"mode":"beautify"}: code

```
@media print {
  @supports (a: b) {
    .a {
      color: red;
    }
  }
}
@media print {
  @supports (a: b) {
    .a {
      color: red;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{@supports(a:b){.a{color:red}}}
```

## prints {"mode":"copy"}: code

```
@media print{@supports (a:b){.a{color:red}}}@media print{@supports (a:b){.a{color:red}}}
```
