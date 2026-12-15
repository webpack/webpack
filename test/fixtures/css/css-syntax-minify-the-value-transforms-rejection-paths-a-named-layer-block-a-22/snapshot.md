## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,20] left-curly-bracket[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] right-curly-bracket[33,34] delim[34,35] ident[35,36] left-curly-bracket[36,37] at-keyword[37,43|38,43] whitespace[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,51] colon[51,52] number[52,53]integer right-curly-bracket[53,54] right-curly-bracket[54,55] right-curly-bracket[55,56] at-keyword[56,62|57,62] whitespace[62,63] ident[63,65] left-curly-bracket[65,66] ident[66,67] left-curly-bracket[67,68] ident[68,73] colon[73,74] ident[74,78] right-curly-bracket[78,79] right-curly-bracket[79,80] right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules: AtRule[0,81] name="media" name[1,6] block[10,81]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,34] name="layer" name[12,17] block[20,34]
      prelude[0]: Whitespace[17,18] value=" "
      prelude[1]: Ident[18,20] value=" x"
      rules: QualifiedRule[21,33] block[22,33]
        prelude: Ident[21,22] value="a"
        declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
          value: Ident[29,32] value="red"
    rules[1]: QualifiedRule[34,56] block[36,56]
      prelude[0]: Delim[34,35] value="."
      prelude[1]: Ident[35,36] value="y"
      rules: AtRule[37,55] name="layer" name[38,43] block[45,55]
        prelude[0]: Whitespace[43,44] value=" "
        prelude[1]: Ident[44,45] value="x"
        rules: QualifiedRule[46,54] block[47,54]
          prelude: Ident[46,47] value="b"
          declarations: Declaration[48,53] name="top" name[48,51] value[52,53]
            value: Number[52,53] value=0 integer value[52,53]
    rules[2]: AtRule[56,80] name="layer" name[57,62] block[65,80]
      prelude[0]: Whitespace[62,63] value=" "
      prelude[1]: Ident[63,65] value=" x"
      rules: QualifiedRule[66,79] block[67,79]
        prelude: Ident[66,67] value="c"
        declarations: Declaration[68,78] name="color" name[68,73] value[74,78]
          value: Ident[74,78] value="lime"
```

## prints {"mode":"beautify"}: code

```
@media all {
  @layer  x {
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
  @layer  x {
    c {
      color: lime;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{@layer  x{a{color:red}c{color:lime}}.y{@layer x{b{top:0}}}}
```

## prints {"mode":"copy"}: code

```
@media all{@layer  x{a{color:red}}.y{@layer x{b{top:0}}}@layer  x{c{color:lime}}}
```
