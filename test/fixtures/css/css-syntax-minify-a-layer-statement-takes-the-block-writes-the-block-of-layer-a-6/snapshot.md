## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-bracket[22,23] at-keyword[23,29|24,29] whitespace[29,30] ident[30,31] left-curly-bracket[31,32] delim[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] ident[41,45] right-curly-bracket[45,46] right-curly-bracket[46,47] at-keyword[47,53|48,53] whitespace[53,54] ident[54,55] left-curly-bracket[55,56] delim[56,57] ident[57,58] left-curly-bracket[58,59] ident[59,64] colon[64,65] ident[65,68] right-curly-bracket[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules[0]: AtRule[0,23] name="layer" name[1,6] block[8,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: QualifiedRule[9,22] block[11,22]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="x"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
  rules[1]: AtRule[23,47] name="layer" name[24,29] block[31,47]
    prelude[0]: Whitespace[29,30] value=" "
    prelude[1]: Ident[30,31] value="b"
    rules: QualifiedRule[32,46] block[34,46]
      prelude[0]: Delim[32,33] value="."
      prelude[1]: Ident[33,34] value="y"
      declarations: Declaration[35,45] name="color" name[35,40] value[41,45]
        value: Ident[41,45] value="blue"
  rules[2]: AtRule[47,70] name="layer" name[48,53] block[55,70]
    prelude[0]: Whitespace[53,54] value=" "
    prelude[1]: Ident[54,55] value="c"
    rules: QualifiedRule[56,69] block[58,69]
      prelude[0]: Delim[56,57] value="."
      prelude[1]: Ident[57,58] value="z"
      declarations: Declaration[59,68] name="color" name[59,64] value[65,68]
        value: Ident[65,68] value="red"
```

## prints {"mode":"beautify"}: code

```
@layer a {
  .x {
    color: red;
  }
}
@layer b {
  .y {
    color: blue;
  }
}
@layer c {
  .z {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a{.x{color:red}}@layer b{.y{color:blue}}@layer c{.z{color:red}}
```

## prints {"mode":"copy"}: code

```
@layer a{.x{color:red}}@layer b{.y{color:blue}}@layer c{.z{color:red}}
```
