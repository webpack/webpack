## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] right-curly-bracket[29,30] at-keyword[30,45|31,45] left-curly-bracket[45,46] delim[46,47] ident[47,48] left-curly-bracket[48,49] ident[49,54] colon[54,55] ident[55,58] right-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules[0]: AtRule[0,30] name="starting-style" name[1,15] block[15,30]
    rules: QualifiedRule[16,29] block[18,29]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="b"
      declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
        value: Ident[25,28] value="red"
  rules[1]: AtRule[30,60] name="starting-style" name[31,45] block[45,60]
    rules: QualifiedRule[46,59] block[48,59]
      prelude[0]: Delim[46,47] value="."
      prelude[1]: Ident[47,48] value="a"
      declarations: Declaration[49,58] name="color" name[49,54] value[55,58]
        value: Ident[55,58] value="red"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .b {
    color: red;
  }
}
@starting-style {
  .a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a,.b{color:red}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.b{color:red}}@starting-style{.a{color:red}}
```
