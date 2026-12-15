## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,13] colon[13,14] ident[14,15] right-parenthesis[15,16] whitespace[16,17] ident[17,18] whitespace[18,19] left-parenthesis[19,20] ident[20,21] colon[21,22] ident[22,23] right-parenthesis[23,24] right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,29] colon[29,30] ident[30,31] right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="supports" name[1,9] block[25,33]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,25] value="("
      value[0]: SimpleBlock[11,16] value="("
        value[0]: Ident[12,13] value="a"
        value[1]: Colon[13,14] value=":"
        value[2]: Ident[14,15] value="b"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,18] value="x"
      value[3]: Whitespace[18,19] value=" "
      value[4]: SimpleBlock[19,24] value="("
        value[0]: Ident[20,21] value="c"
        value[1]: Colon[21,22] value=":"
        value[2]: Ident[22,23] value="d"
    rules: QualifiedRule[26,32] block[27,32]
      prelude: Ident[26,27] value="a"
      declarations: Declaration[28,31] name="b" name[28,29] value[30,31]
        value: Ident[30,31] value="c"
```

## prints {"mode":"beautify"}: code

```
@supports ((a:b) x (c:d)) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports((a:b) x (c:d)){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@supports ((a:b) x (c:d)){a{b:c}}
```
