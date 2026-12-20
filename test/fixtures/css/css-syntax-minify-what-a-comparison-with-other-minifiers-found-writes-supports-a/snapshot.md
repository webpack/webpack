## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,13] colon[13,14] ident[14,15] right-parenthesis[15,16] whitespace[16,17] ident[17,19] whitespace[19,20] left-parenthesis[20,21] ident[21,22] colon[22,23] ident[23,24] right-parenthesis[24,25] right-parenthesis[25,26] left-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="supports" name[1,9] block[26,34]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,26] value="("
      value[0]: SimpleBlock[11,16] value="("
        value[0]: Ident[12,13] value="a"
        value[1]: Colon[13,14] value=":"
        value[2]: Ident[14,15] value="b"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,19] value="or"
      value[3]: Whitespace[19,20] value=" "
      value[4]: SimpleBlock[20,25] value="("
        value[0]: Ident[21,22] value="c"
        value[1]: Colon[22,23] value=":"
        value[2]: Ident[23,24] value="d"
    rules: QualifiedRule[27,33] block[28,33]
      prelude: Ident[27,28] value="a"
      declarations: Declaration[29,32] name="x" name[29,30] value[31,32]
        value: Number[31,32] value=1 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
@supports ((a: b) or (c: d)) {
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
@supports ((a:b) or (c:d)){a{x:1}}
```
