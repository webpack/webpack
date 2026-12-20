## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,13] colon[13,14] whitespace[14,15] ident[15,18] semicolon[18,19] whitespace[19,20] delim[20,21] colon[21,22] ident[22,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,35] colon[35,36] whitespace[36,37] ident[37,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] whitespace[43,44] right-curly-bracket[44,45] whitespace[45,46] right-curly-bracket[46,47] whitespace[47,48] ident[48,49] whitespace[49,50] left-curly-bracket[50,51] whitespace[51,52] ident[52,53] whitespace[53,54] left-curly-bracket[54,55] whitespace[55,56] ident[56,61] colon[61,62] whitespace[62,63] ident[63,66] semicolon[66,67] whitespace[67,68] delim[68,69] colon[69,70] ident[70,75] whitespace[75,76] left-curly-bracket[76,77] whitespace[77,78] ident[78,83] colon[83,84] whitespace[84,85] ident[85,88] semicolon[88,89] whitespace[89,90] right-curly-bracket[90,91] whitespace[91,92] right-curly-bracket[92,93] whitespace[93,94] right-curly-bracket[94,95] end=95
```

## parses: tree

```
Stylesheet[0,95]
  rules[0]: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,45] block[6,45]
      prelude[0]: Ident[4,5] value="i"
      prelude[1]: Whitespace[5,6] value=" "
      declarations: Declaration[8,18] name="color" name[8,13] value[15,18]
        value: Ident[15,18] value="red"
      rules: QualifiedRule[20,43] block[28,43]
        prelude[0]: Delim[20,21] value="&"
        prelude[1]: Colon[21,22] value=":"
        prelude[2]: Ident[22,27] value="hover"
        prelude[3]: Whitespace[27,28] value=" "
        declarations: Declaration[30,40] name="color" name[30,35] value[37,40]
          value: Ident[37,40] value="red"
  rules[1]: QualifiedRule[48,95] block[50,95]
    prelude[0]: Ident[48,49] value="b"
    prelude[1]: Whitespace[49,50] value=" "
    rules: QualifiedRule[52,93] block[54,93]
      prelude[0]: Ident[52,53] value="i"
      prelude[1]: Whitespace[53,54] value=" "
      declarations: Declaration[56,66] name="color" name[56,61] value[63,66]
        value: Ident[63,66] value="red"
      rules: QualifiedRule[68,91] block[76,91]
        prelude[0]: Delim[68,69] value="&"
        prelude[1]: Colon[69,70] value=":"
        prelude[2]: Ident[70,75] value="hover"
        prelude[3]: Whitespace[75,76] value=" "
        declarations: Declaration[78,88] name="color" name[78,83] value[85,88]
          value: Ident[85,88] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  i {
    color: red;
    &:hover {
      color: red;
    }
  }
}
b {
  i {
    color: red;
    &:hover {
      color: red;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{i{color:red;&:hover{color:red}}}b{i{color:red;&:hover{color:red}}}
```

## prints {"mode":"copy"}: code

```
a { i { color: red; &:hover { color: red; } } } b { i { color: red; &:hover { color: red; } } }
```
