## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-bracket[22,23] at-keyword[23,29|24,29] whitespace[29,30] ident[30,31] left-curly-bracket[31,32] delim[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] ident[41,44] right-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: AtRule[0,23] name="layer" name[1,6] block[8,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: QualifiedRule[9,22] block[11,22]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="b"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
  rules[1]: AtRule[23,46] name="layer" name[24,29] block[31,46]
    prelude[0]: Whitespace[29,30] value=" "
    prelude[1]: Ident[30,31] value="a"
    rules: QualifiedRule[32,45] block[34,45]
      prelude[0]: Delim[32,33] value="."
      prelude[1]: Ident[33,34] value="a"
      declarations: Declaration[35,44] name="color" name[35,40] value[41,44]
        value: Ident[41,44] value="red"
```

## prints {"mode":"beautify"}: code

```
@layer a {
  .b {
    color: red;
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
@layer a{.a,.b{color:red}}
```

## prints {"mode":"copy"}: code

```
@layer a{.b{color:red}}@layer a{.a{color:red}}
```
