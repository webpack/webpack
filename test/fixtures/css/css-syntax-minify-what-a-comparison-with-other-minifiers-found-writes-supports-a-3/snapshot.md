## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] colon[12,13] ident[13,14] right-parenthesis[14,15] whitespace[15,16] ident[16,19] whitespace[19,20] left-parenthesis[20,21] left-parenthesis[21,22] ident[22,23] colon[23,24] ident[24,25] right-parenthesis[25,26] right-parenthesis[26,27] left-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="supports" name[1,9] block[27,35]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,15] value="("
      value[0]: Ident[11,12] value="a"
      value[1]: Colon[12,13] value=":"
      value[2]: Ident[13,14] value="b"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Ident[16,19] value="and"
    prelude[4]: Whitespace[19,20] value=" "
    prelude[5]: SimpleBlock[20,27] value="("
      value: SimpleBlock[21,26] value="("
        value[0]: Ident[22,23] value="c"
        value[1]: Colon[23,24] value=":"
        value[2]: Ident[24,25] value="d"
    rules: QualifiedRule[28,34] block[29,34]
      prelude: Ident[28,29] value="a"
      declarations: Declaration[30,33] name="x" name[30,31] value[32,33]
        value: Number[32,33] value=1 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
@supports (a: b) and ((c: d)) {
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
@supports (a:b) and ((c:d)){a{x:1}}
```
