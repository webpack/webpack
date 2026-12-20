## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] colon[12,13] ident[13,14] right-parenthesis[14,15] whitespace[15,16] ident[16,19] whitespace[19,20] left-parenthesis[20,21] ident[21,22] colon[22,23] ident[23,24] right-parenthesis[24,25] whitespace[25,26] ident[26,28] whitespace[28,29] left-parenthesis[29,30] ident[30,31] colon[31,32] ident[32,33] right-parenthesis[33,34] left-curly-bracket[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,42] colon[42,43] ident[43,46] right-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="supports" name[1,9] block[34,48]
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
    prelude[6]: Whitespace[25,26] value=" "
    prelude[7]: Ident[26,28] value="or"
    prelude[8]: Whitespace[28,29] value=" "
    prelude[9]: SimpleBlock[29,34] value="("
      value[0]: Ident[30,31] value="e"
      value[1]: Colon[31,32] value=":"
      value[2]: Ident[32,33] value="f"
    rules: QualifiedRule[35,47] block[36,47]
      prelude: Ident[35,36] value="a"
      declarations: Declaration[37,46] name="color" name[37,42] value[43,46]
        value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (a: b) and (c: d) or (e: f) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(a:b) and (c:d) or (e:f){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (a:b) and (c:d) or (e:f){a{color:red}}
```
