## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,20] left-curly-bracket[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] right-curly-bracket[33,34] delim[34,35] ident[35,36] left-curly-bracket[36,37] at-keyword[37,43|38,43] whitespace[43,44] ident[44,46] left-curly-bracket[46,47] ident[47,48] left-curly-bracket[48,49] ident[49,52] colon[52,53] number[53,54]integer right-curly-bracket[54,55] right-curly-bracket[55,56] right-curly-bracket[56,57] at-keyword[57,63|58,63] whitespace[63,64] ident[64,66] left-curly-bracket[66,67] ident[67,68] left-curly-bracket[68,69] ident[69,74] colon[74,75] ident[75,79] right-curly-bracket[79,80] right-curly-bracket[80,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules: AtRule[0,82] name="media" name[1,6] block[10,82]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,34] name="layer" name[12,17] block[20,34]
      prelude[0]: Whitespace[17,18] value=" "
      prelude[1]: Ident[18,20] value=" x"
      rules: QualifiedRule[21,33] block[22,33]
        prelude: Ident[21,22] value="a"
        declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
          value: Ident[29,32] value="red"
    rules[1]: QualifiedRule[34,57] block[36,57]
      prelude[0]: Delim[34,35] value="."
      prelude[1]: Ident[35,36] value="y"
      rules: AtRule[37,56] name="layer" name[38,43] block[46,56]
        prelude[0]: Whitespace[43,44] value=" "
        prelude[1]: Ident[44,46] value=" x"
        rules: QualifiedRule[47,55] block[48,55]
          prelude: Ident[47,48] value="b"
          declarations: Declaration[49,54] name="top" name[49,52] value[53,54]
            value: Number[53,54] value=0 integer value[53,54]
    rules[2]: AtRule[57,81] name="layer" name[58,63] block[66,81]
      prelude[0]: Whitespace[63,64] value=" "
      prelude[1]: Ident[64,66] value=" x"
      rules: QualifiedRule[67,80] block[68,80]
        prelude: Ident[67,68] value="c"
        declarations: Declaration[69,79] name="color" name[69,74] value[75,79]
          value: Ident[75,79] value="lime"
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
    @layer  x {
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
@media all{@layer  x{a{color:red}}.y{@layer  x{b{top:0}}}@layer  x{c{color:lime}}}
```

## prints {"mode":"copy"}: code

```
@media all{@layer  x{a{color:red}}.y{@layer  x{b{top:0}}}@layer  x{c{color:lime}}}
```
