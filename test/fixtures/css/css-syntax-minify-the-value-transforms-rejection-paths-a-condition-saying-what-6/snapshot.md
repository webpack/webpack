## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,13] whitespace[13,14] left-parenthesis[14,15] ident[15,16] colon[16,17] ident[17,18] right-parenthesis[18,19] whitespace[19,20] ident[20,23] whitespace[23,24] ident[24,27] whitespace[27,28] left-parenthesis[28,29] ident[29,30] colon[30,31] ident[31,32] right-parenthesis[32,33] left-curly-bracket[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="supports" name[1,9] block[33,47]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,13] value="not"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: SimpleBlock[14,19] value="("
      value[0]: Ident[15,16] value="a"
      value[1]: Colon[16,17] value=":"
      value[2]: Ident[17,18] value="b"
    prelude[4]: Whitespace[19,20] value=" "
    prelude[5]: Ident[20,23] value="and"
    prelude[6]: Whitespace[23,24] value=" "
    prelude[7]: Ident[24,27] value="not"
    prelude[8]: Whitespace[27,28] value=" "
    prelude[9]: SimpleBlock[28,33] value="("
      value[0]: Ident[29,30] value="a"
      value[1]: Colon[30,31] value=":"
      value[2]: Ident[31,32] value="b"
    rules: QualifiedRule[34,46] block[35,46]
      prelude: Ident[34,35] value="a"
      declarations: Declaration[36,45] name="color" name[36,41] value[42,45]
        value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports not (a: b) and not (a: b) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports not (a:b) and not (a:b){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports not (a:b) and not (a:b){a{color:red}}
```
