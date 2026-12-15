## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,20] colon[20,21] number[21,22]integer right-parenthesis[22,23] whitespace[23,24] ident[24,27] whitespace[27,28] left-parenthesis[28,29] ident[29,30] colon[30,31] number[31,32]integer right-parenthesis[32,33] semicolon[33,34] at-keyword[34,40|35,40] whitespace[40,41] left-parenthesis[41,42] ident[42,45] right-parenthesis[45,46] whitespace[46,47] ident[47,50] whitespace[50,51] left-parenthesis[51,52] ident[52,53] colon[53,54] number[54,55]integer right-parenthesis[55,56] left-curly-bracket[56,57] ident[57,58] left-curly-bracket[58,59] ident[59,64] colon[64,65] ident[65,68] right-curly-bracket[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules[0]: AtRule[0,33] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,23] value="("
      value[0]: Ident[19,20] value="a"
      value[1]: Colon[20,21] value=":"
      value[2]: Number[21,22] value=1 integer value[21,22]
    prelude[4]: Whitespace[23,24] value=" "
    prelude[5]: Ident[24,27] value="and"
    prelude[6]: Whitespace[27,28] value=" "
    prelude[7]: SimpleBlock[28,33] value="("
      value[0]: Ident[29,30] value="b"
      value[1]: Colon[30,31] value=":"
      value[2]: Number[31,32] value=2 integer value[31,32]
  rules[1]: AtRule[34,70] name="media" name[35,40] block[56,70]
    prelude[0]: Whitespace[40,41] value=" "
    prelude[1]: SimpleBlock[41,46] value="("
      value: Ident[42,45] value="--m"
    prelude[2]: Whitespace[46,47] value=" "
    prelude[3]: Ident[47,50] value="and"
    prelude[4]: Whitespace[50,51] value=" "
    prelude[5]: SimpleBlock[51,56] value="("
      value[0]: Ident[52,53] value="c"
      value[1]: Colon[53,54] value=":"
      value[2]: Number[54,55] value=3 integer value[54,55]
    rules: QualifiedRule[57,69] block[58,69]
      prelude: Ident[57,58] value="a"
      declarations: Declaration[59,68] name="color" name[59,64] value[65,68]
        value: Ident[65,68] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (a:1) and (b:2);
@media (--m) and (c:3) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (a:1) and (b:2);@media (--m) and (c:3){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (a:1) and (b:2) and (c:3){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (a:1) and (b:2);@media (--m) and (c:3){a{color:red}}
```
