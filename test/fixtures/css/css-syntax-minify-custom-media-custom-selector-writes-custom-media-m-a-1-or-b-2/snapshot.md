## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,20] colon[20,21] number[21,22]integer right-parenthesis[22,23] whitespace[23,24] ident[24,26] whitespace[26,27] left-parenthesis[27,28] ident[28,29] colon[29,30] number[30,31]integer right-parenthesis[31,32] semicolon[32,33] at-keyword[33,39|34,39] whitespace[39,40] left-parenthesis[40,41] ident[41,44] right-parenthesis[44,45] whitespace[45,46] ident[46,49] whitespace[49,50] left-parenthesis[50,51] ident[51,52] colon[52,53] number[53,54]integer right-parenthesis[54,55] left-curly-bracket[55,56] ident[56,57] left-curly-bracket[57,58] ident[58,63] colon[63,64] ident[64,67] right-curly-bracket[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules[0]: AtRule[0,32] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,23] value="("
      value[0]: Ident[19,20] value="a"
      value[1]: Colon[20,21] value=":"
      value[2]: Number[21,22] value=1 integer value[21,22]
    prelude[4]: Whitespace[23,24] value=" "
    prelude[5]: Ident[24,26] value="or"
    prelude[6]: Whitespace[26,27] value=" "
    prelude[7]: SimpleBlock[27,32] value="("
      value[0]: Ident[28,29] value="b"
      value[1]: Colon[29,30] value=":"
      value[2]: Number[30,31] value=2 integer value[30,31]
  rules[1]: AtRule[33,69] name="media" name[34,39] block[55,69]
    prelude[0]: Whitespace[39,40] value=" "
    prelude[1]: SimpleBlock[40,45] value="("
      value: Ident[41,44] value="--m"
    prelude[2]: Whitespace[45,46] value=" "
    prelude[3]: Ident[46,49] value="and"
    prelude[4]: Whitespace[49,50] value=" "
    prelude[5]: SimpleBlock[50,55] value="("
      value[0]: Ident[51,52] value="c"
      value[1]: Colon[52,53] value=":"
      value[2]: Number[53,54] value=3 integer value[53,54]
    rules: QualifiedRule[56,68] block[57,68]
      prelude: Ident[56,57] value="a"
      declarations: Declaration[58,67] name="color" name[58,63] value[64,67]
        value: Ident[64,67] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (a:1) or (b:2);
@media (--m) and (c:3) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (a:1) or (b:2);@media (--m) and (c:3){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media ((a:1) or (b:2)) and (c:3){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (a:1) or (b:2);@media (--m) and (c:3){a{color:red}}
```
