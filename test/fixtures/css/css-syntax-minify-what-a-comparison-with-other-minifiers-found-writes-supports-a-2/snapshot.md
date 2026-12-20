## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] colon[12,13] ident[13,14] right-parenthesis[14,15] whitespace[15,16] ident[16,18] whitespace[18,19] left-parenthesis[19,20] ident[20,21] colon[21,22] ident[22,23] right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,28] colon[28,29] number[29,30]integer right-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="supports" name[1,9] block[24,32]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,15] value="("
      value[0]: Ident[11,12] value="a"
      value[1]: Colon[12,13] value=":"
      value[2]: Ident[13,14] value="b"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Ident[16,18] value="or"
    prelude[4]: Whitespace[18,19] value=" "
    prelude[5]: SimpleBlock[19,24] value="("
      value[0]: Ident[20,21] value="c"
      value[1]: Colon[21,22] value=":"
      value[2]: Ident[22,23] value="d"
    rules: QualifiedRule[25,31] block[26,31]
      prelude: Ident[25,26] value="a"
      declarations: Declaration[27,30] name="x" name[27,28] value[29,30]
        value: Number[29,30] value=1 integer value[29,30]
```

## prints {"mode":"beautify"}: code

```
@supports (a: b) or (c: d) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(a:b) or (c:d){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports (a:b) or (c:d){a{x:1}}
```
