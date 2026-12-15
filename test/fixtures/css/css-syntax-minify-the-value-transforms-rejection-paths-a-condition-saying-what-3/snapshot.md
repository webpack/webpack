## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,13] colon[13,14] ident[14,15] right-parenthesis[15,16] whitespace[16,17] ident[17,19] whitespace[19,20] left-parenthesis[20,21] ident[21,22] colon[22,23] ident[23,24] right-parenthesis[24,25] right-parenthesis[25,26] whitespace[26,27] ident[27,30] whitespace[30,31] left-parenthesis[31,32] left-parenthesis[32,33] ident[33,34] colon[34,35] ident[35,36] right-parenthesis[36,37] whitespace[37,38] ident[38,40] whitespace[40,41] left-parenthesis[41,42] ident[42,43] colon[43,44] ident[44,45] right-parenthesis[45,46] right-parenthesis[46,47] left-curly-bracket[47,48] ident[48,49] left-curly-bracket[49,50] ident[50,55] colon[55,56] ident[56,59] right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: AtRule[0,61] name="supports" name[1,9] block[47,61]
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
    prelude[2]: Whitespace[26,27] value=" "
    prelude[3]: Ident[27,30] value="and"
    prelude[4]: Whitespace[30,31] value=" "
    prelude[5]: SimpleBlock[31,47] value="("
      value[0]: SimpleBlock[32,37] value="("
        value[0]: Ident[33,34] value="a"
        value[1]: Colon[34,35] value=":"
        value[2]: Ident[35,36] value="b"
      value[1]: Whitespace[37,38] value=" "
      value[2]: Ident[38,40] value="or"
      value[3]: Whitespace[40,41] value=" "
      value[4]: SimpleBlock[41,46] value="("
        value[0]: Ident[42,43] value="c"
        value[1]: Colon[43,44] value=":"
        value[2]: Ident[44,45] value="d"
    rules: QualifiedRule[48,60] block[49,60]
      prelude: Ident[48,49] value="a"
      declarations: Declaration[50,59] name="color" name[50,55] value[56,59]
        value: Ident[56,59] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports ((a: b) or (c: d)) and ((a: b) or (c: d)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(a:b) or (c:d){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports ((a:b) or (c:d)) and ((a:b) or (c:d)){a{color:red}}
```
