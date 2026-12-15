## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] right-curly-bracket[32,33] delim[33,34] ident[34,35] left-curly-bracket[35,36] at-keyword[36,42|37,42] left-curly-bracket[42,43] ident[43,44] left-curly-bracket[44,45] ident[45,48] colon[48,49] number[49,50]integer right-curly-bracket[50,51] right-curly-bracket[51,52] right-curly-bracket[52,53] at-keyword[53,59|54,59] whitespace[59,60] ident[60,61] left-curly-bracket[61,62] ident[62,63] left-curly-bracket[63,64] ident[64,69] colon[69,70] ident[70,74] right-curly-bracket[74,75] right-curly-bracket[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: AtRule[0,77] name="media" name[1,6] block[10,77]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,33] name="layer" name[12,17] block[19,33]
      prelude[0]: Whitespace[17,18] value=" "
      prelude[1]: Ident[18,19] value="x"
      rules: QualifiedRule[20,32] block[21,32]
        prelude: Ident[20,21] value="a"
        declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
          value: Ident[28,31] value="red"
    rules[1]: QualifiedRule[33,53] block[35,53]
      prelude[0]: Delim[33,34] value="."
      prelude[1]: Ident[34,35] value="b"
      rules: AtRule[36,52] name="layer" name[37,42] block[42,52]
        rules: QualifiedRule[43,51] block[44,51]
          prelude: Ident[43,44] value="q"
          declarations: Declaration[45,50] name="top" name[45,48] value[49,50]
            value: Number[49,50] value=0 integer value[49,50]
    rules[2]: AtRule[53,76] name="layer" name[54,59] block[61,76]
      prelude[0]: Whitespace[59,60] value=" "
      prelude[1]: Ident[60,61] value="x"
      rules: QualifiedRule[62,75] block[63,75]
        prelude: Ident[62,63] value="c"
        declarations: Declaration[64,74] name="color" name[64,69] value[70,74]
          value: Ident[70,74] value="lime"
```

## prints {"mode":"beautify"}: code

```
@media all {
  @layer x {
    a {
      color: red;
    }
  }
  .b {
    @layer {
      q {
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
@media all{@layer x{a{color:red}c{color:lime}}.b{@layer{q{top:0}}}}
```

## prints {"mode":"copy"}: code

```
@media all{@layer x{a{color:red}}.b{@layer{q{top:0}}}@layer x{c{color:lime}}}
```
