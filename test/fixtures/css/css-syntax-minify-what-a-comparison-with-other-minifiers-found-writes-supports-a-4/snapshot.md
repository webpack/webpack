## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] colon[12,13] ident[13,14] right-parenthesis[14,15] whitespace[15,16] ident[16,19] whitespace[19,20] left-parenthesis[20,21] ident[21,22] colon[22,23] ident[23,24] right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,29] colon[29,30] number[30,31]integer right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="supports" name[1,9] block[25,33]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,15] value="("
      value[0]: Ident[11,12] value="a"
      value[1]: Colon[12,13] value=":"
      value[2]: Ident[13,14] value="b"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Ident[16,19] value="and"
    prelude[4]: Whitespace[19,20] value=" "
    prelude[5]: SimpleBlock[20,25] value="("
      value[0]: Ident[21,22] value="c"
      value[1]: Colon[22,23] value=":"
      value[2]: Ident[23,24] value="d"
    rules: QualifiedRule[26,32] block[27,32]
      prelude: Ident[26,27] value="a"
      declarations: Declaration[28,31] name="x" name[28,29] value[30,31]
        value: Number[30,31] value=1 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
@supports (a: b) and (c: d) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(a:b) and (c:d){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports (a:b) and (c:d){a{x:1}}
```
