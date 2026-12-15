## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,13] whitespace[13,14] left-parenthesis[14,15] left-parenthesis[15,16] ident[16,17] colon[17,18] ident[18,19] right-parenthesis[19,20] whitespace[20,21] ident[21,23] whitespace[23,24] left-parenthesis[24,25] ident[25,26] colon[26,27] ident[27,28] right-parenthesis[28,29] right-parenthesis[29,30] left-curly-bracket[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="supports" name[1,9] block[30,38]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,13] value="not"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: SimpleBlock[14,30] value="("
      value[0]: SimpleBlock[15,20] value="("
        value[0]: Ident[16,17] value="a"
        value[1]: Colon[17,18] value=":"
        value[2]: Ident[18,19] value="b"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Ident[21,23] value="or"
      value[3]: Whitespace[23,24] value=" "
      value[4]: SimpleBlock[24,29] value="("
        value[0]: Ident[25,26] value="c"
        value[1]: Colon[26,27] value=":"
        value[2]: Ident[27,28] value="d"
    rules: QualifiedRule[31,37] block[32,37]
      prelude: Ident[31,32] value="a"
      declarations: Declaration[33,36] name="x" name[33,34] value[35,36]
        value: Number[35,36] value=1 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
@supports not ((a: b) or (c: d)) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports not ((a:b) or (c:d)){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports not ((a:b) or (c:d)){a{x:1}}
```
