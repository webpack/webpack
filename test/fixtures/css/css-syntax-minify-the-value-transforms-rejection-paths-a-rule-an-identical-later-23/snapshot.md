## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,17] left-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,29] colon[29,30] number[30,31]integer right-curly-bracket[31,32] right-curly-bracket[32,33] at-keyword[33,39|34,39] whitespace[39,40] ident[40,41] left-curly-bracket[41,42] delim[42,43] ident[43,44] left-curly-bracket[44,45] ident[45,46] colon[46,47] number[47,48]integer right-curly-bracket[48,49] right-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: AtRule[0,51] name="layer" name[1,6] block[8,51]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="u"
    rules[0]: AtRule[9,33] name="layer" name[10,15] block[17,33]
      prelude[0]: Whitespace[15,16] value=" "
      prelude[1]: Ident[16,17] value="a"
      rules[0]: QualifiedRule[18,25] block[20,25]
        prelude[0]: Delim[18,19] value="."
        prelude[1]: Ident[19,20] value="x"
        declarations: Declaration[21,24] name="c" name[21,22] value[23,24]
          value: Number[23,24] value=1 integer value[23,24]
      rules[1]: QualifiedRule[25,32] block[27,32]
        prelude[0]: Delim[25,26] value="."
        prelude[1]: Ident[26,27] value="y"
        declarations: Declaration[28,31] name="c" name[28,29] value[30,31]
          value: Number[30,31] value=2 integer value[30,31]
    rules[1]: AtRule[33,50] name="layer" name[34,39] block[41,50]
      prelude[0]: Whitespace[39,40] value=" "
      prelude[1]: Ident[40,41] value="a"
      rules: QualifiedRule[42,49] block[44,49]
        prelude[0]: Delim[42,43] value="."
        prelude[1]: Ident[43,44] value="x"
        declarations: Declaration[45,48] name="c" name[45,46] value[47,48]
          value: Number[47,48] value=1 integer value[47,48]
```

## prints {"mode":"beautify"}: code

```
@layer u {
  @layer a {
    .x {
      c: 1;
    }
    .y {
      c: 2;
    }
  }
  @layer a {
    .x {
      c: 1;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@layer u{@layer a{.y{c:2}.x{c:1}}}
```

## prints {"mode":"copy"}: code

```
@layer u{@layer a{.x{c:1}.y{c:2}}@layer a{.x{c:1}}}
```
