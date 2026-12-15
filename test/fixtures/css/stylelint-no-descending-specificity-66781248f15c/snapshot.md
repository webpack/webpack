## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] ident[5,8] delim[8,9] ident[9,12] whitespace[12,13] delim[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] whitespace[32,33] ident[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] delim[37,38] ident[38,41] whitespace[41,42] delim[42,43] whitespace[43,44] left-curly-bracket[44,45] whitespace[45,46] ident[46,51] colon[51,52] whitespace[52,53] ident[53,56] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] whitespace[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules[0]: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,30] block[15,30]
      prelude[0]: Delim[4,5] value="."
      prelude[1]: Ident[5,8] value="foo"
      prelude[2]: Delim[8,9] value="."
      prelude[3]: Ident[9,12] value="bar"
      prelude[4]: Whitespace[12,13] value=" "
      prelude[5]: Delim[13,14] value="&"
      prelude[6]: Whitespace[14,15] value=" "
      declarations: Declaration[17,27] name="color" name[17,22] value[24,27]
        value: Ident[24,27] value="red"
  rules[1]: QualifiedRule[33,61] block[35,61]
    prelude[0]: Ident[33,34] value="b"
    prelude[1]: Whitespace[34,35] value=" "
    rules: QualifiedRule[37,59] block[44,59]
      prelude[0]: Delim[37,38] value="."
      prelude[1]: Ident[38,41] value="foo"
      prelude[2]: Whitespace[41,42] value=" "
      prelude[3]: Delim[42,43] value="&"
      prelude[4]: Whitespace[43,44] value=" "
      declarations: Declaration[46,56] name="color" name[46,51] value[53,56]
        value: Ident[53,56] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  .foo.bar & {
    color: red;
  }
}
b {
  .foo & {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{.foo.bar &{color:red}}b{.foo &{color:red}}
```

## prints {"mode":"copy"}: code

```
a { .foo.bar & { color: red; } } b { .foo & { color: red; } }
```
