## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,13] colon[13,14] ident[14,15] right-parenthesis[15,16] whitespace[16,17] ident[17,20] whitespace[20,21] left-parenthesis[21,22] ident[22,23] colon[23,24] ident[24,25] right-parenthesis[25,26] whitespace[26,27] ident[27,29] whitespace[29,30] left-parenthesis[30,31] ident[31,32] colon[32,33] ident[33,34] right-parenthesis[34,35] right-parenthesis[35,36] left-curly-bracket[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,40] colon[40,41] ident[41,42] right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="supports" name[1,9] block[36,44]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,36] value="("
      value[0]: SimpleBlock[11,16] value="("
        value[0]: Ident[12,13] value="a"
        value[1]: Colon[13,14] value=":"
        value[2]: Ident[14,15] value="b"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,20] value="and"
      value[3]: Whitespace[20,21] value=" "
      value[4]: SimpleBlock[21,26] value="("
        value[0]: Ident[22,23] value="c"
        value[1]: Colon[23,24] value=":"
        value[2]: Ident[24,25] value="d"
      value[5]: Whitespace[26,27] value=" "
      value[6]: Ident[27,29] value="or"
      value[7]: Whitespace[29,30] value=" "
      value[8]: SimpleBlock[30,35] value="("
        value[0]: Ident[31,32] value="e"
        value[1]: Colon[32,33] value=":"
        value[2]: Ident[33,34] value="f"
    rules: QualifiedRule[37,43] block[38,43]
      prelude: Ident[37,38] value="a"
      declarations: Declaration[39,42] name="b" name[39,40] value[41,42]
        value: Ident[41,42] value="c"
```

## prints {"mode":"beautify"}: code

```
@supports ((a:b) and (c:d) or (e:f)) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports((a:b) and (c:d) or (e:f)){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@supports ((a:b) and (c:d) or (e:f)){a{b:c}}
```
