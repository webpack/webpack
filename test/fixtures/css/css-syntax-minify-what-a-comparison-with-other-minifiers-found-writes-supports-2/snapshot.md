## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,13] whitespace[13,14] left-parenthesis[14,15] left-parenthesis[15,16] left-parenthesis[16,17] ident[17,18] colon[18,19] ident[19,20] right-parenthesis[20,21] whitespace[21,22] ident[22,24] whitespace[24,25] left-parenthesis[25,26] ident[26,27] colon[27,28] ident[28,29] right-parenthesis[29,30] right-parenthesis[30,31] right-parenthesis[31,32] left-curly-bracket[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,36] colon[36,37] number[37,38]integer right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="supports" name[1,9] block[32,40]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,13] value="not"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: SimpleBlock[14,32] value="("
      value: SimpleBlock[15,31] value="("
        value[0]: SimpleBlock[16,21] value="("
          value[0]: Ident[17,18] value="a"
          value[1]: Colon[18,19] value=":"
          value[2]: Ident[19,20] value="b"
        value[1]: Whitespace[21,22] value=" "
        value[2]: Ident[22,24] value="or"
        value[3]: Whitespace[24,25] value=" "
        value[4]: SimpleBlock[25,30] value="("
          value[0]: Ident[26,27] value="c"
          value[1]: Colon[27,28] value=":"
          value[2]: Ident[28,29] value="d"
    rules: QualifiedRule[33,39] block[34,39]
      prelude: Ident[33,34] value="a"
      declarations: Declaration[35,38] name="x" name[35,36] value[37,38]
        value: Number[37,38] value=1 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
@supports not (((a: b) or (c: d))) {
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
@supports not (((a:b) or (c:d))){a{x:1}}
```
