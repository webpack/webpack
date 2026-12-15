## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="b"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,30] block[15,30]
    prelude[0]: Delim[13,14] value="."
    prelude[1]: Ident[14,15] value="a"
    rules: QualifiedRule[16,29] block[18,29]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="b"
      declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
        value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
.b {
  color: red;
}
.a {
  .b {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.b{color:red}.a{.b{color:red}}
```

## prints {"mode":"copy"}: code

```
.b{color:red}.a{.b{color:red}}
```
