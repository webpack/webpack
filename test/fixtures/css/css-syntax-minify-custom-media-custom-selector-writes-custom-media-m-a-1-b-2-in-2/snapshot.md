## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,20] colon[20,21] number[21,22]integer right-parenthesis[22,23] comma[23,24] left-parenthesis[24,25] ident[25,26] colon[26,27] number[27,28]integer right-parenthesis[28,29] semicolon[29,30] at-keyword[30,36|31,36] whitespace[36,37] left-parenthesis[37,38] left-parenthesis[38,39] ident[39,42] right-parenthesis[42,43] whitespace[43,44] ident[44,47] whitespace[47,48] left-parenthesis[48,49] ident[49,50] colon[50,51] number[51,52]integer right-parenthesis[52,53] right-parenthesis[53,54] left-curly-bracket[54,55] ident[55,56] left-curly-bracket[56,57] ident[57,62] colon[62,63] ident[63,66] right-curly-bracket[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules[0]: AtRule[0,29] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,23] value="("
      value[0]: Ident[19,20] value="a"
      value[1]: Colon[20,21] value=":"
      value[2]: Number[21,22] value=1 integer value[21,22]
    prelude[4]: Comma[23,24] value=","
    prelude[5]: SimpleBlock[24,29] value="("
      value[0]: Ident[25,26] value="b"
      value[1]: Colon[26,27] value=":"
      value[2]: Number[27,28] value=2 integer value[27,28]
  rules[1]: AtRule[30,68] name="media" name[31,36] block[54,68]
    prelude[0]: Whitespace[36,37] value=" "
    prelude[1]: SimpleBlock[37,54] value="("
      value[0]: SimpleBlock[38,43] value="("
        value: Ident[39,42] value="--m"
      value[1]: Whitespace[43,44] value=" "
      value[2]: Ident[44,47] value="and"
      value[3]: Whitespace[47,48] value=" "
      value[4]: SimpleBlock[48,53] value="("
        value[0]: Ident[49,50] value="c"
        value[1]: Colon[50,51] value=":"
        value[2]: Number[51,52] value=3 integer value[51,52]
    rules: QualifiedRule[55,67] block[56,67]
      prelude: Ident[55,56] value="a"
      declarations: Declaration[57,66] name="color" name[57,62] value[63,66]
        value: Ident[63,66] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (a:1), (b:2);
@media ((--m) and (c:3)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (a:1),(b:2);@media ((--m) and (c:3)){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (((a:1) or (b:2)) and (c:3)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (a:1),(b:2);@media ((--m) and (c:3)){a{color:red}}
```
