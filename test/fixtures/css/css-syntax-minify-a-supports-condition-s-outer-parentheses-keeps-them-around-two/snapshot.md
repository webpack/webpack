## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,13] colon[13,14] ident[14,15] right-parenthesis[15,16] whitespace[16,17] left-parenthesis[17,18] ident[18,19] colon[19,20] ident[20,21] right-parenthesis[21,22] right-parenthesis[22,23] left-curly-bracket[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,27] colon[27,28] ident[28,29] right-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="supports" name[1,9] block[23,31]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,23] value="("
      value[0]: SimpleBlock[11,16] value="("
        value[0]: Ident[12,13] value="a"
        value[1]: Colon[13,14] value=":"
        value[2]: Ident[14,15] value="b"
      value[1]: Whitespace[16,17] value=" "
      value[2]: SimpleBlock[17,22] value="("
        value[0]: Ident[18,19] value="c"
        value[1]: Colon[19,20] value=":"
        value[2]: Ident[20,21] value="d"
    rules: QualifiedRule[24,30] block[25,30]
      prelude: Ident[24,25] value="a"
      declarations: Declaration[26,29] name="b" name[26,27] value[28,29]
        value: Ident[28,29] value="c"
```

## prints {"mode":"beautify"}: code

```
@supports ((a:b) (c:d)) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports((a:b) (c:d)){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@supports ((a:b) (c:d)){a{b:c}}
```
