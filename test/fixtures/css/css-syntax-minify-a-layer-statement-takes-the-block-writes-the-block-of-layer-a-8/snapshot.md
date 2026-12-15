## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,22] right-curly-bracket[22,23] right-curly-bracket[23,24] at-keyword[24,30|25,30] whitespace[30,31] ident[31,32] left-curly-bracket[32,33] delim[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules[0]: AtRule[0,24] name="layer" name[1,6] block[8,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: QualifiedRule[9,23] block[11,23]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="y"
      declarations: Declaration[12,22] name="color" name[12,17] value[18,22]
        value: Ident[18,22] value="blue"
  rules[1]: AtRule[24,47] name="layer" name[25,30] block[32,47]
    prelude[0]: Whitespace[30,31] value=" "
    prelude[1]: Ident[31,32] value="b"
    rules: QualifiedRule[33,46] block[35,46]
      prelude[0]: Delim[33,34] value="."
      prelude[1]: Ident[34,35] value="x"
      declarations: Declaration[36,45] name="color" name[36,41] value[42,45]
        value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
@layer a {
  .y {
    color: blue;
  }
}
@layer b {
  .x {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a{.y{color:blue}}@layer b{.x{color:red}}
```

## prints {"mode":"copy"}: code

```
@layer a{.y{color:blue}}@layer b{.x{color:red}}
```
