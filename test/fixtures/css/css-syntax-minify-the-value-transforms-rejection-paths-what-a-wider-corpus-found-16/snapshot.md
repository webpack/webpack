## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] colon[12,13] ident[13,14] right-parenthesis[14,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,23] colon[23,24] dimension[24,27|24,25|25,27]integer right-curly-bracket[27,28] right-curly-bracket[28,29] at-keyword[29,38|30,38] whitespace[38,39] left-parenthesis[39,40] ident[40,41] colon[41,42] ident[42,43] right-parenthesis[43,44] left-curly-bracket[44,45] delim[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,53] colon[53,54] dimension[54,57|54,55|55,57]integer right-curly-bracket[57,58] right-curly-bracket[58,59] at-keyword[59,68|60,68] whitespace[68,69] left-parenthesis[69,70] ident[70,71] colon[71,72] ident[72,73] right-parenthesis[73,74] left-curly-bracket[74,75] delim[75,76] ident[76,77] left-curly-bracket[77,78] ident[78,82] colon[82,83] dimension[83,86|83,84|84,86]integer right-curly-bracket[86,87] right-curly-bracket[87,88] at-keyword[88,97|89,97] whitespace[97,98] left-parenthesis[98,99] ident[99,100] colon[100,101] ident[101,102] right-parenthesis[102,103] left-curly-bracket[103,104] delim[104,105] ident[105,106] left-curly-bracket[106,107] ident[107,112] colon[112,113] dimension[113,116|113,114|114,116]integer right-curly-bracket[116,117] right-curly-bracket[117,118] end=118
```

## parses: tree

```
Stylesheet[0,118]
  rules[0]: AtRule[0,29] name="supports" name[1,9] block[15,29]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,15] value="("
      value[0]: Ident[11,12] value="x"
      value[1]: Colon[12,13] value=":"
      value[2]: Ident[13,14] value="y"
    rules: QualifiedRule[16,28] block[18,28]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,27] name="left" name[19,23] value[24,27]
        value: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
  rules[1]: AtRule[29,59] name="supports" name[30,38] block[44,59]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: SimpleBlock[39,44] value="("
      value[0]: Ident[40,41] value="x"
      value[1]: Colon[41,42] value=":"
      value[2]: Ident[42,43] value="y"
    rules: QualifiedRule[45,58] block[47,58]
      prelude[0]: Delim[45,46] value="."
      prelude[1]: Ident[46,47] value="a"
      declarations: Declaration[48,57] name="right" name[48,53] value[54,57]
        value: Dimension[54,57] name="px" value=1 integer name[55,57] value[54,55]
  rules[2]: AtRule[59,88] name="supports" name[60,68] block[74,88]
    prelude[0]: Whitespace[68,69] value=" "
    prelude[1]: SimpleBlock[69,74] value="("
      value[0]: Ident[70,71] value="x"
      value[1]: Colon[71,72] value=":"
      value[2]: Ident[72,73] value="y"
    rules: QualifiedRule[75,87] block[77,87]
      prelude[0]: Delim[75,76] value="."
      prelude[1]: Ident[76,77] value="b"
      declarations: Declaration[78,86] name="left" name[78,82] value[83,86]
        value: Dimension[83,86] name="px" value=1 integer name[84,86] value[83,84]
  rules[3]: AtRule[88,118] name="supports" name[89,97] block[103,118]
    prelude[0]: Whitespace[97,98] value=" "
    prelude[1]: SimpleBlock[98,103] value="("
      value[0]: Ident[99,100] value="x"
      value[1]: Colon[100,101] value=":"
      value[2]: Ident[101,102] value="y"
    rules: QualifiedRule[104,117] block[106,117]
      prelude[0]: Delim[104,105] value="."
      prelude[1]: Ident[105,106] value="b"
      declarations: Declaration[107,116] name="right" name[107,112] value[113,116]
        value: Dimension[113,116] name="px" value=1 integer name[114,116] value[113,114]
```

## prints {"mode":"beautify"}: code

```
@supports (x: y) {
  .a {
    left: 1px;
  }
}
@supports (x: y) {
  .a {
    right: 1px;
  }
}
@supports (x: y) {
  .b {
    left: 1px;
  }
}
@supports (x: y) {
  .b {
    right: 1px;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(x:y){.a,.b{left:1px;right:1px}}
```

## prints {"mode":"copy"}: code

```
@supports (x:y){.a{left:1px}}@supports (x:y){.a{right:1px}}@supports (x:y){.b{left:1px}}@supports (x:y){.b{right:1px}}
```
