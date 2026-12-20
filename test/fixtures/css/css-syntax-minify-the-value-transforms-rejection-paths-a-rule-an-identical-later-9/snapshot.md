## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] right-curly-bracket[16,17] delim[17,18] ident[18,19] left-curly-bracket[19,20] delim[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules[0]: QualifiedRule[0,17] block[2,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    rules: QualifiedRule[3,16] block[5,16]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="b"
      declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
        value: Ident[12,15] value="red"
  rules[1]: QualifiedRule[17,34] block[19,34]
    prelude[0]: Delim[17,18] value="."
    prelude[1]: Ident[18,19] value="c"
    rules: QualifiedRule[20,33] block[22,33]
      prelude[0]: Delim[20,21] value="."
      prelude[1]: Ident[21,22] value="b"
      declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
        value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  .b {
    color: red;
  }
}
.c {
  .b {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{.b{color:red}}.c{.b{color:red}}
```

## prints {"mode":"copy"}: code

```
.a{.b{color:red}}.c{.b{color:red}}
```
