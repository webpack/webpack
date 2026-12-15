## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] number[13,14]integer semicolon[14,15] delim[15,16] whitespace[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,20] colon[20,21] dimension[21,24|21,22|22,24]integer right-curly-bracket[24,25] right-curly-bracket[25,26] right-curly-bracket[26,27] at-keyword[27,33|28,33] whitespace[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,39] colon[39,40] number[40,41]integer semicolon[41,42] delim[42,43] whitespace[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,47] colon[47,48] dimension[48,51|48,49|49,51]integer right-curly-bracket[51,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: AtRule[0,27] name="media" name[1,6] block[8,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,26] block[10,26]
      prelude: Ident[9,10] value="a"
      declarations: Declaration[11,14] name="t" name[11,12] value[13,14]
        value: Number[13,14] value=0 integer value[13,14]
      rules: QualifiedRule[15,25] block[18,25]
        prelude[0]: Delim[15,16] value="&"
        prelude[1]: Whitespace[16,17] value=" "
        prelude[2]: Ident[17,18] value="i"
        declarations: Declaration[19,24] name="t" name[19,20] value[21,24]
          value: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
  rules[1]: AtRule[27,54] name="media" name[28,33] block[35,54]
    prelude[0]: Whitespace[33,34] value=" "
    prelude[1]: Ident[34,35] value="x"
    rules: QualifiedRule[36,53] block[37,53]
      prelude: Ident[36,37] value="b"
      declarations: Declaration[38,41] name="t" name[38,39] value[40,41]
        value: Number[40,41] value=0 integer value[40,41]
      rules: QualifiedRule[42,52] block[45,52]
        prelude[0]: Delim[42,43] value="&"
        prelude[1]: Whitespace[43,44] value=" "
        prelude[2]: Ident[44,45] value="i"
        declarations: Declaration[46,51] name="t" name[46,47] value[48,51]
          value: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
```

## prints {"mode":"beautify"}: code

```
@media x {
  a {
    t: 0;
    & i {
      t: 1px;
    }
  }
}
@media x {
  b {
    t: 0;
    & i {
      t: 1px;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media x{a{t:0;& i{t:1px}}b{t:0;& i{t:1px}}}
```

## prints {"mode":"copy"}: code

```
@media x{a{t:0;& i{t:1px}}}@media x{b{t:0;& i{t:1px}}}
```
