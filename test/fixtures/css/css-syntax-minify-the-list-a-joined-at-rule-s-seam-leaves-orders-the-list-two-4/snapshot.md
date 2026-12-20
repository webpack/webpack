## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,9] right-parenthesis[9,10] left-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] right-curly-bracket[24,25] at-keyword[25,31|26,31] left-parenthesis[31,32] delim[32,33] ident[33,34] right-parenthesis[34,35] left-curly-bracket[35,36] delim[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,44] colon[44,45] ident[45,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules[0]: AtRule[0,25] name="scope" name[1,6] block[10,25]
    prelude: SimpleBlock[6,10] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,9] value="x"
    rules: QualifiedRule[11,24] block[13,24]
      prelude[0]: Delim[11,12] value="."
      prelude[1]: Ident[12,13] value="b"
      declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
        value: Ident[20,23] value="red"
  rules[1]: AtRule[25,50] name="scope" name[26,31] block[35,50]
    prelude: SimpleBlock[31,35] value="("
      value[0]: Delim[32,33] value="."
      value[1]: Ident[33,34] value="x"
    rules: QualifiedRule[36,49] block[38,49]
      prelude[0]: Delim[36,37] value="."
      prelude[1]: Ident[37,38] value="a"
      declarations: Declaration[39,48] name="color" name[39,44] value[45,48]
        value: Ident[45,48] value="red"
```

## prints {"mode":"beautify"}: code

```
@scope (.x) {
  .b {
    color: red;
  }
}
@scope (.x) {
  .a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.x){.a,.b{color:red}}
```

## prints {"mode":"copy"}: code

```
@scope(.x){.b{color:red}}@scope(.x){.a{color:red}}
```
