## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] colon[12,13] ident[13,14] right-parenthesis[14,15] whitespace[15,16] ident[16,18] whitespace[18,19] left-parenthesis[19,20] ident[20,21] colon[21,22] ident[22,23] right-parenthesis[23,24] whitespace[24,25] ident[25,27] whitespace[27,28] left-parenthesis[28,29] ident[29,30] colon[30,31] ident[31,32] right-parenthesis[32,33] left-curly-bracket[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="supports" name[1,9] block[33,47]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,15] value="("
      value[0]: Ident[11,12] value="a"
      value[1]: Colon[12,13] value=":"
      value[2]: Ident[13,14] value="b"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Ident[16,18] value="or"
    prelude[4]: Whitespace[18,19] value=" "
    prelude[5]: SimpleBlock[19,24] value="("
      value[0]: Ident[20,21] value="a"
      value[1]: Colon[21,22] value=":"
      value[2]: Ident[22,23] value="b"
    prelude[6]: Whitespace[24,25] value=" "
    prelude[7]: Ident[25,27] value="or"
    prelude[8]: Whitespace[27,28] value=" "
    prelude[9]: SimpleBlock[28,33] value="("
      value[0]: Ident[29,30] value="c"
      value[1]: Colon[30,31] value=":"
      value[2]: Ident[31,32] value="d"
    rules: QualifiedRule[34,46] block[35,46]
      prelude: Ident[34,35] value="a"
      declarations: Declaration[36,45] name="color" name[36,41] value[42,45]
        value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (a: b) or (a: b) or (c: d) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(a:b) or (c:d){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (a:b) or (a:b) or (c:d){a{color:red}}
```
