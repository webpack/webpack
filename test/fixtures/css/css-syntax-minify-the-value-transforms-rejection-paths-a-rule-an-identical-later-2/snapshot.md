## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,29] right-curly-bracket[29,30] delim[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] ident[39,42] right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    rules[0]: QualifiedRule[3,16] block[5,16]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="b"
      declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
        value: Ident[12,15] value="red"
    rules[1]: QualifiedRule[16,30] block[18,30]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="x"
      declarations: Declaration[19,29] name="color" name[19,24] value[25,29]
        value: Ident[25,29] value="teal"
    rules[2]: QualifiedRule[30,43] block[32,43]
      prelude[0]: Delim[30,31] value="."
      prelude[1]: Ident[31,32] value="b"
      declarations: Declaration[33,42] name="color" name[33,38] value[39,42]
        value: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  .b {
    color: red;
  }
  .x {
    color: teal;
  }
  .b {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{.x{color:teal}.b{color:red}}
```

## prints {"mode":"copy"}: code

```
.a{.b{color:red}.x{color:teal}.b{color:red}}
```
