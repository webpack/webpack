## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,17] left-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] right-curly-bracket[25,26] right-curly-bracket[26,27] at-keyword[27,33|28,33] whitespace[33,34] ident[34,35] left-curly-bracket[35,36] at-keyword[36,42|37,42] whitespace[42,43] ident[43,44] left-curly-bracket[44,45] delim[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,49] colon[49,50] number[50,51]integer right-curly-bracket[51,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: AtRule[0,27] name="media" name[1,6] block[8,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: AtRule[9,26] name="media" name[10,15] block[17,26]
      prelude[0]: Whitespace[15,16] value=" "
      prelude[1]: Ident[16,17] value="b"
      rules: QualifiedRule[18,25] block[20,25]
        prelude[0]: Delim[18,19] value="."
        prelude[1]: Ident[19,20] value="x"
        declarations: Declaration[21,24] name="t" name[21,22] value[23,24]
          value: Number[23,24] value=0 integer value[23,24]
  rules[1]: AtRule[27,54] name="media" name[28,33] block[35,54]
    prelude[0]: Whitespace[33,34] value=" "
    prelude[1]: Ident[34,35] value="a"
    rules: AtRule[36,53] name="media" name[37,42] block[44,53]
      prelude[0]: Whitespace[42,43] value=" "
      prelude[1]: Ident[43,44] value="b"
      rules: QualifiedRule[45,52] block[47,52]
        prelude[0]: Delim[45,46] value="."
        prelude[1]: Ident[46,47] value="y"
        declarations: Declaration[48,51] name="t" name[48,49] value[50,51]
          value: Number[50,51] value=0 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
@media a {
  @media b {
    .x {
      t: 0;
    }
  }
}
@media a {
  @media b {
    .y {
      t: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media a{@media b{.x,.y{t:0}}}
```

## prints {"mode":"copy"}: code

```
@media a{@media b{.x{t:0}}}@media a{@media b{.y{t:0}}}
```
