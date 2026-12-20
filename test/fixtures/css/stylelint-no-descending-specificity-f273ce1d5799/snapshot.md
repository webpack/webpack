## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] ident[5,8] delim[8,9] ident[9,12] whitespace[12,13] delim[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] whitespace[32,33] ident[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] ident[37,42] colon[42,43] whitespace[43,44] ident[44,47] semicolon[47,48] whitespace[48,49] delim[49,50] ident[50,53] whitespace[53,54] delim[54,55] whitespace[55,56] left-curly-bracket[56,57] whitespace[57,58] ident[58,63] colon[63,64] whitespace[64,65] ident[65,68] semicolon[68,69] whitespace[69,70] right-curly-bracket[70,71] whitespace[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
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
  rules[1]: QualifiedRule[33,73] block[35,73]
    prelude[0]: Ident[33,34] value="a"
    prelude[1]: Whitespace[34,35] value=" "
    declarations: Declaration[37,47] name="color" name[37,42] value[44,47]
      value: Ident[44,47] value="red"
    rules: QualifiedRule[49,71] block[56,71]
      prelude[0]: Delim[49,50] value="."
      prelude[1]: Ident[50,53] value="foo"
      prelude[2]: Whitespace[53,54] value=" "
      prelude[3]: Delim[54,55] value="&"
      prelude[4]: Whitespace[55,56] value=" "
      declarations: Declaration[58,68] name="color" name[58,63] value[65,68]
        value: Ident[65,68] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  .foo.bar & {
    color: red;
  }
}
a {
  color: red;
  .foo & {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{.foo.bar &{color:red}}a{color:red;.foo &{color:red}}
```

## prints {"mode":"copy"}: code

```
a { .foo.bar & { color: red; } } a { color: red; .foo & { color: red; } }
```
