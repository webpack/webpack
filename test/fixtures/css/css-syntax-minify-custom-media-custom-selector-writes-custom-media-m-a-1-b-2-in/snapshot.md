## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,20] colon[20,21] number[21,22]integer right-parenthesis[22,23] comma[23,24] left-parenthesis[24,25] ident[25,26] colon[26,27] number[27,28]integer right-parenthesis[28,29] semicolon[29,30] at-keyword[30,36|31,36] whitespace[36,37] left-parenthesis[37,38] ident[38,41] right-parenthesis[41,42] whitespace[42,43] ident[43,45] whitespace[45,46] left-parenthesis[46,47] ident[47,48] colon[48,49] number[49,50]integer right-parenthesis[50,51] left-curly-bracket[51,52] ident[52,53] left-curly-bracket[53,54] ident[54,59] colon[59,60] ident[60,63] right-curly-bracket[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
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
  rules[1]: AtRule[30,65] name="media" name[31,36] block[51,65]
    prelude[0]: Whitespace[36,37] value=" "
    prelude[1]: SimpleBlock[37,42] value="("
      value: Ident[38,41] value="--m"
    prelude[2]: Whitespace[42,43] value=" "
    prelude[3]: Ident[43,45] value="or"
    prelude[4]: Whitespace[45,46] value=" "
    prelude[5]: SimpleBlock[46,51] value="("
      value[0]: Ident[47,48] value="c"
      value[1]: Colon[48,49] value=":"
      value[2]: Number[49,50] value=3 integer value[49,50]
    rules: QualifiedRule[52,64] block[53,64]
      prelude: Ident[52,53] value="a"
      declarations: Declaration[54,63] name="color" name[54,59] value[60,63]
        value: Ident[60,63] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (a:1), (b:2);
@media (--m) or (c:3) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (a:1),(b:2);@media (--m) or (c:3){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media ((a:1) or (b:2)) or (c:3){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (a:1),(b:2);@media (--m) or (c:3){a{color:red}}
```
