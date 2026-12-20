## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] right-curly-bracket[21,22] at-keyword[22,28|23,28] whitespace[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] ident[39,43] right-curly-bracket[43,44] right-curly-bracket[44,45] at-keyword[45,51|46,51] whitespace[51,52] ident[52,53] left-curly-bracket[53,54] ident[54,55] left-curly-bracket[55,56] ident[56,61] colon[61,62] ident[62,66] right-curly-bracket[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules[0]: AtRule[0,22] name="layer" name[1,6] block[8,22]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,21] block[10,21]
      prelude: Ident[9,10] value="a"
      declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
        value: Ident[17,20] value="red"
  rules[1]: AtRule[22,45] name="layer" name[23,28] block[30,45]
    prelude[0]: Whitespace[28,29] value=" "
    prelude[1]: Ident[29,30] value="y"
    rules: QualifiedRule[31,44] block[32,44]
      prelude: Ident[31,32] value="b"
      declarations: Declaration[33,43] name="color" name[33,38] value[39,43]
        value: Ident[39,43] value="blue"
  rules[2]: AtRule[45,68] name="layer" name[46,51] block[53,68]
    prelude[0]: Whitespace[51,52] value=" "
    prelude[1]: Ident[52,53] value="x"
    rules: QualifiedRule[54,67] block[55,67]
      prelude: Ident[54,55] value="c"
      declarations: Declaration[56,66] name="color" name[56,61] value[62,66]
        value: Ident[62,66] value="lime"
```

## prints {"mode":"beautify"}: code

```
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

```

## prints {"mode":"minify"}: code

```
@layer x{a{color:red}c{color:lime}}@layer y{b{color:blue}}
```

## prints {"mode":"copy"}: code

```
@layer x{a{color:red}}@layer y{b{color:blue}}@layer x{c{color:lime}}
```
