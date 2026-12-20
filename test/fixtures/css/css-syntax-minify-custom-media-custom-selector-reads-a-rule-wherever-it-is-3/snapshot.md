## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] right-curly-bracket[25,26] at-keyword[26,39|27,39] whitespace[39,40] ident[40,43] whitespace[43,44] left-parenthesis[44,45] ident[45,46] colon[46,47] function[47,49|47,48] ident[49,50] semicolon[50,51] ident[51,52] right-parenthesis[52,53] right-parenthesis[53,54] whitespace[54,55] ident[55,58] whitespace[58,59] left-parenthesis[59,60] ident[60,61] colon[61,62] left-square-bracket[62,63] ident[63,64] semicolon[64,65] ident[65,66] right-square-bracket[66,67] right-parenthesis[67,68] semicolon[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules[0]: AtRule[0,26] name="media" name[1,6] block[12,26]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,12] value="("
      value: Ident[8,11] value="--m"
    rules: QualifiedRule[13,25] block[14,25]
      prelude: Ident[13,14] value="a"
      declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
        value: Ident[21,24] value="red"
  rules[1]: AtRule[26,68] name="custom-media" name[27,39]
    prelude[0]: Whitespace[39,40] value=" "
    prelude[1]: Ident[40,43] value="--m"
    prelude[2]: Whitespace[43,44] value=" "
    prelude[3]: SimpleBlock[44,54] value="("
      value[0]: Ident[45,46] value="a"
      value[1]: Colon[46,47] value=":"
      value[2]: Function[47,53] name="f" name[47,48]
        value[0]: Ident[49,50] value="b"
        value[1]: Semicolon[50,51] value=";"
        value[2]: Ident[51,52] value="c"
    prelude[4]: Whitespace[54,55] value=" "
    prelude[5]: Ident[55,58] value="and"
    prelude[6]: Whitespace[58,59] value=" "
    prelude[7]: SimpleBlock[59,68] value="("
      value[0]: Ident[60,61] value="d"
      value[1]: Colon[61,62] value=":"
      value[2]: SimpleBlock[62,67] value="["
        value[0]: Ident[63,64] value="e"
        value[1]: Semicolon[64,65] value=";"
        value[2]: Ident[65,66] value="f"
```

## prints {"mode":"beautify"}: code

```
@media (--m) {
  a {
    color: red;
  }
}
@custom-media --m (a:f(b;c)) and (d:[e;f]);

```

## prints {"mode":"minify"}: code

```
@media (--m){a{color:red}}@custom-media --m (a:f(b;c)) and (d:[e;f]);
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (a:f(b;c)) and (d:[e;f]){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (--m){a{color:red}}@custom-media --m (a:f(b;c)) and (d:[e;f]);
```
