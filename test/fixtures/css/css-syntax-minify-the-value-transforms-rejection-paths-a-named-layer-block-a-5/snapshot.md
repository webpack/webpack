## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] right-curly-bracket[32,33] at-keyword[33,39|34,39] whitespace[39,40] ident[40,41] left-curly-bracket[41,42] ident[42,43] left-curly-bracket[43,44] ident[44,49] colon[49,50] ident[50,54] right-curly-bracket[54,55] right-curly-bracket[55,56] at-keyword[56,62|57,62] whitespace[62,63] ident[63,64] left-curly-bracket[64,65] ident[65,66] left-curly-bracket[66,67] ident[67,72] colon[72,73] ident[73,77] right-curly-bracket[77,78] right-curly-bracket[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: AtRule[0,80] name="media" name[1,6] block[10,80]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,33] name="layer" name[12,17] block[19,33]
      prelude[0]: Whitespace[17,18] value=" "
      prelude[1]: Ident[18,19] value="x"
      rules: QualifiedRule[20,32] block[21,32]
        prelude: Ident[20,21] value="a"
        declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
          value: Ident[28,31] value="red"
    rules[1]: AtRule[33,56] name="layer" name[34,39] block[41,56]
      prelude[0]: Whitespace[39,40] value=" "
      prelude[1]: Ident[40,41] value="y"
      rules: QualifiedRule[42,55] block[43,55]
        prelude: Ident[42,43] value="b"
        declarations: Declaration[44,54] name="color" name[44,49] value[50,54]
          value: Ident[50,54] value="blue"
    rules[2]: AtRule[56,79] name="layer" name[57,62] block[64,79]
      prelude[0]: Whitespace[62,63] value=" "
      prelude[1]: Ident[63,64] value="x"
      rules: QualifiedRule[65,78] block[66,78]
        prelude: Ident[65,66] value="c"
        declarations: Declaration[67,77] name="color" name[67,72] value[73,77]
          value: Ident[73,77] value="lime"
```

## prints {"mode":"beautify"}: code

```
@media all {
  @layer x {
    a {
      color: red;
    }
  }
  @layer y {
    b {
      color: blue;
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
@media all{@layer x{a{color:red}c{color:lime}}@layer y{b{color:blue}}}
```

## prints {"mode":"copy"}: code

```
@media all{@layer x{a{color:red}}@layer y{b{color:blue}}@layer x{c{color:lime}}}
```
