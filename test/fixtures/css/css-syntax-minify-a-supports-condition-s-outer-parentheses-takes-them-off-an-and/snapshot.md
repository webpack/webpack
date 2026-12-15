## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,13] colon[13,14] ident[14,15] right-parenthesis[15,16] whitespace[16,17] ident[17,20] whitespace[20,21] left-parenthesis[21,22] ident[22,23] colon[23,24] ident[24,25] right-parenthesis[25,26] whitespace[26,27] ident[27,30] whitespace[30,31] left-parenthesis[31,32] ident[32,33] colon[33,34] ident[34,35] right-parenthesis[35,36] right-parenthesis[36,37] left-curly-bracket[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,41] colon[41,42] ident[42,43] right-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="supports" name[1,9] block[37,45]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,37] value="("
      value[0]: SimpleBlock[11,16] value="("
        value[0]: Ident[12,13] value="a"
        value[1]: Colon[13,14] value=":"
        value[2]: Ident[14,15] value="b"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,20] value="AND"
      value[3]: Whitespace[20,21] value=" "
      value[4]: SimpleBlock[21,26] value="("
        value[0]: Ident[22,23] value="c"
        value[1]: Colon[23,24] value=":"
        value[2]: Ident[24,25] value="d"
      value[5]: Whitespace[26,27] value=" "
      value[6]: Ident[27,30] value="and"
      value[7]: Whitespace[30,31] value=" "
      value[8]: SimpleBlock[31,36] value="("
        value[0]: Ident[32,33] value="e"
        value[1]: Colon[33,34] value=":"
        value[2]: Ident[34,35] value="f"
    rules: QualifiedRule[38,44] block[39,44]
      prelude: Ident[38,39] value="a"
      declarations: Declaration[40,43] name="b" name[40,41] value[42,43]
        value: Ident[42,43] value="c"
```

## prints {"mode":"beautify"}: code

```
@supports ((a: b) and (c: d) and (e: f)) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(a:b) AND (c:d) and (e:f){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@supports ((a:b) AND (c:d) and (e:f)){a{b:c}}
```
