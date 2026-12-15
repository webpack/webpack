## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,13|9,12] semicolon[13,14] at-keyword[14,21|15,21] whitespace[21,22] string[22,27|23,26] semicolon[27,28] whitespace[28,29] delim[29,30] ident[30,37] whitespace[37,38] left-curly-bracket[38,39] whitespace[39,40] at-keyword[40,46|41,46] whitespace[46,47] left-parenthesis[47,48] ident[48,57] colon[57,58] whitespace[58,59] dimension[59,65|59,63|63,65]integer right-parenthesis[65,66] whitespace[66,67] left-curly-bracket[67,68] whitespace[68,69] ident[69,78] colon[78,79] whitespace[79,80] dimension[80,85|80,83|83,85]integer semicolon[85,86] whitespace[86,87] right-curly-bracket[87,88] whitespace[88,89] right-curly-bracket[89,90] whitespace[90,91] end=91
```

## parses: tree

```
Stylesheet[0,91]
  rules[0]: AtRule[0,13] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,13] value="foo" value[9,12]
  rules[1]: AtRule[14,27] name="import" name[15,21]
    prelude[0]: Whitespace[21,22] value=" "
    prelude[1]: String[22,27] value="bar" value[23,26]
  rules[2]: QualifiedRule[29,90] block[38,90]
    prelude[0]: Delim[29,30] value="."
    prelude[1]: Ident[30,37] value="wrapper"
    prelude[2]: Whitespace[37,38] value=" "
    rules: AtRule[40,88] name="media" name[41,46] block[67,88]
      prelude[0]: Whitespace[46,47] value=" "
      prelude[1]: SimpleBlock[47,66] value="("
        value[0]: Ident[48,57] value="min-width"
        value[1]: Colon[57,58] value=":"
        value[2]: Whitespace[58,59] value=" "
        value[3]: Dimension[59,65] name="px" value=1025 integer name[63,65] value[59,63]
      prelude[2]: Whitespace[66,67] value=" "
      declarations: Declaration[69,85] name="max-width" name[69,78] value[80,85]
        value: Dimension[80,85] name="px" value=600 integer name[83,85] value[80,83]
```

## prints {"mode":"beautify"}: code

```
@import "foo";
@import "bar";
.wrapper {
  @media (min-width: 1025px) {
    max-width: 600px;
  }
}

```

## prints {"mode":"minify"}: code

```
@import "foo";@import "bar";.wrapper{@media (width>=1025px){max-width:600px}}
```

## prints {"mode":"copy"}: code

```
@import "foo";@import "bar";
.wrapper {
@media (min-width: 1025px) {
max-width: 600px;
}
}

```
