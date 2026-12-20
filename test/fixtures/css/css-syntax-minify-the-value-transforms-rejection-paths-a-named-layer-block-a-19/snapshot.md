## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] right-curly-bracket[32,33] delim[33,34] ident[34,35] left-curly-bracket[35,36] at-keyword[36,42|37,42] whitespace[42,43] ident[43,44] left-curly-bracket[44,45] ident[45,46] left-curly-bracket[46,47] ident[47,50] colon[50,51] number[51,52]integer right-curly-bracket[52,53] right-curly-bracket[53,54] right-curly-bracket[54,55] at-keyword[55,61|56,61] whitespace[61,62] ident[62,63] left-curly-bracket[63,64] ident[64,65] left-curly-bracket[65,66] ident[66,71] colon[71,72] ident[72,76] right-curly-bracket[76,77] right-curly-bracket[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: AtRule[0,79] name="media" name[1,6] block[10,79]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,33] name="layer" name[12,17] block[19,33]
      prelude[0]: Whitespace[17,18] value=" "
      prelude[1]: Ident[18,19] value="x"
      rules: QualifiedRule[20,32] block[21,32]
        prelude: Ident[20,21] value="a"
        declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
          value: Ident[28,31] value="red"
    rules[1]: QualifiedRule[33,55] block[35,55]
      prelude[0]: Delim[33,34] value="."
      prelude[1]: Ident[34,35] value="y"
      rules: AtRule[36,54] name="layer" name[37,42] block[44,54]
        prelude[0]: Whitespace[42,43] value=" "
        prelude[1]: Ident[43,44] value="x"
        rules: QualifiedRule[45,53] block[46,53]
          prelude: Ident[45,46] value="b"
          declarations: Declaration[47,52] name="top" name[47,50] value[51,52]
            value: Number[51,52] value=0 integer value[51,52]
    rules[2]: AtRule[55,78] name="layer" name[56,61] block[63,78]
      prelude[0]: Whitespace[61,62] value=" "
      prelude[1]: Ident[62,63] value="x"
      rules: QualifiedRule[64,77] block[65,77]
        prelude: Ident[64,65] value="c"
        declarations: Declaration[66,76] name="color" name[66,71] value[72,76]
          value: Ident[72,76] value="lime"
```

## prints {"mode":"beautify"}: code

```
@media all {
  @layer x {
    a {
      color: red;
    }
  }
  .y {
    @layer x {
      b {
        top: 0;
      }
    }
  }
  @layer x {
    c {
      color: lime;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{@layer x{a{color:red}}.y{@layer x{b{top:0}}}@layer x{c{color:lime}}}
```

## prints {"mode":"copy"}: code

```
@media all{@layer x{a{color:red}}.y{@layer x{b{top:0}}}@layer x{c{color:lime}}}
```
