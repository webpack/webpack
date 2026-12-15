## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] left-square-bracket[8,9] ident[9,10] delim[10,11] string[11,14|12,13] right-square-bracket[14,15] right-parenthesis[15,16] left-curly-bracket[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,20] colon[20,21] ident[21,22] right-curly-bracket[22,23] right-curly-bracket[23,24] ident[24,25] left-square-bracket[25,26] ident[26,27] delim[27,28] string[28,31|29,30] right-square-bracket[31,32] left-curly-bracket[32,33] ident[33,34] colon[34,35] ident[35,36] right-curly-bracket[36,37] at-keyword[37,43|38,43] whitespace[43,44] left-parenthesis[44,45] left-square-bracket[45,46] delim[46,47] string[47,50|48,49] right-square-bracket[50,51] right-parenthesis[51,52] left-curly-bracket[52,53] ident[53,54] left-square-bracket[54,55] ident[55,56] delim[56,57] string[57,60|58,59] right-square-bracket[60,61] left-curly-bracket[61,62] ident[62,63] colon[63,64] ident[64,65] right-curly-bracket[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules[0]: AtRule[0,24] name="scope" name[1,6] block[16,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,16] value="("
      value: SimpleBlock[8,15] value="["
        value[0]: Ident[9,10] value="b"
        value[1]: Delim[10,11] value="="
        value[2]: String[11,14] value="c" value[12,13]
    rules: QualifiedRule[17,23] block[18,23]
      prelude: Ident[17,18] value="d"
      declarations: Declaration[19,22] name="e" name[19,20] value[21,22]
        value: Ident[21,22] value="f"
  rules[1]: QualifiedRule[24,37] block[32,37]
    prelude[0]: Ident[24,25] value="a"
    prelude[1]: SimpleBlock[25,32] value="["
      value[0]: Ident[26,27] value="b"
      value[1]: Delim[27,28] value="="
      value[2]: String[28,31] value="c" value[29,30]
    declarations: Declaration[33,36] name="d" name[33,34] value[35,36]
      value: Ident[35,36] value="e"
  rules[2]: AtRule[37,67] name="media" name[38,43] block[52,67]
    prelude[0]: Whitespace[43,44] value=" "
    prelude[1]: SimpleBlock[44,52] value="("
      value: SimpleBlock[45,51] value="["
        value[0]: Delim[46,47] value="="
        value[1]: String[47,50] value="a" value[48,49]
    rules: QualifiedRule[53,66] block[61,66]
      prelude[0]: Ident[53,54] value="a"
      prelude[1]: SimpleBlock[54,61] value="["
        value[0]: Ident[55,56] value="b"
        value[1]: Delim[56,57] value="="
        value[2]: String[57,60] value="c" value[58,59]
      declarations: Declaration[62,65] name="d" name[62,63] value[64,65]
        value: Ident[64,65] value="e"
```

## prints {"mode":"beautify"}: code

```
@scope ([b="c"]) {
  d {
    e: f;
  }
}
a[b="c"] {
  d: e;
}
@media ([="a"]) {
  a[b="c"] {
    d: e;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope([b=c]){d{e:f}}a[b=c]{d:e}@media ([="a"]){a[b=c]{d:e}}
```

## prints {"mode":"copy"}: code

```
@scope ([b="c"]){d{e:f}}a[b="c"]{d:e}@media ([="a"]){a[b="c"]{d:e}}
```
