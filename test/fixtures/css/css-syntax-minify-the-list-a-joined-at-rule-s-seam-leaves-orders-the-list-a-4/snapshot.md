## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-bracket[22,23] at-keyword[23,32|24,32] whitespace[32,33] left-parenthesis[33,34] ident[34,39] colon[39,40] ident[40,43] right-parenthesis[43,44] left-curly-bracket[44,45] delim[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,51] colon[51,52] number[52,53]integer right-curly-bracket[53,54] right-curly-bracket[54,55] at-keyword[55,61|56,61] whitespace[61,62] ident[62,63] left-curly-bracket[63,64] delim[64,65] ident[65,66] left-curly-bracket[66,67] ident[67,72] colon[72,73] ident[73,76] right-curly-bracket[76,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules[0]: AtRule[0,23] name="layer" name[1,6] block[8,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: QualifiedRule[9,22] block[11,22]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="b"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
  rules[1]: AtRule[23,55] name="supports" name[24,32] block[44,55]
    prelude[0]: Whitespace[32,33] value=" "
    prelude[1]: SimpleBlock[33,44] value="("
      value[0]: Ident[34,39] value="color"
      value[1]: Colon[39,40] value=":"
      value[2]: Ident[40,43] value="red"
    rules: QualifiedRule[45,54] block[47,54]
      prelude[0]: Delim[45,46] value="."
      prelude[1]: Ident[46,47] value="q"
      declarations: Declaration[48,53] name="top" name[48,51] value[52,53]
        value: Number[52,53] value=0 integer value[52,53]
  rules[2]: AtRule[55,78] name="layer" name[56,61] block[63,78]
    prelude[0]: Whitespace[61,62] value=" "
    prelude[1]: Ident[62,63] value="a"
    rules: QualifiedRule[64,77] block[66,77]
      prelude[0]: Delim[64,65] value="."
      prelude[1]: Ident[65,66] value="a"
      declarations: Declaration[67,76] name="color" name[67,72] value[73,76]
        value: Ident[73,76] value="red"
```

## prints {"mode":"beautify"}: code

```
@layer a {
  .b {
    color: red;
  }
}
@supports (color: red) {
  .q {
    top: 0;
  }
}
@layer a {
  .a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a{.a,.b{color:red}}@supports(color:red){.q{top:0}}
```

## prints {"mode":"copy"}: code

```
@layer a{.b{color:red}}@supports (color:red){.q{top:0}}@layer a{.a{color:red}}
```
