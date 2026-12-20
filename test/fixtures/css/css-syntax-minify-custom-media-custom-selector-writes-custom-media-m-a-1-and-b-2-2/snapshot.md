## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,20] colon[20,21] number[21,22]integer right-parenthesis[22,23] whitespace[23,24] ident[24,27] whitespace[27,28] left-parenthesis[28,29] ident[29,30] colon[30,31] number[31,32]integer right-parenthesis[32,33] semicolon[33,34] at-keyword[34,40|35,40] whitespace[40,41] ident[41,44] whitespace[44,45] left-parenthesis[45,46] ident[46,49] right-parenthesis[49,50] left-curly-bracket[50,51] ident[51,52] left-curly-bracket[52,53] ident[53,58] colon[58,59] ident[59,62] right-curly-bracket[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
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
  rules[1]: AtRule[34,64] name="media" name[35,40] block[50,64]
    prelude[0]: Whitespace[40,41] value=" "
    prelude[1]: Ident[41,44] value="not"
    prelude[2]: Whitespace[44,45] value=" "
    prelude[3]: SimpleBlock[45,50] value="("
      value: Ident[46,49] value="--m"
    rules: QualifiedRule[51,63] block[52,63]
      prelude: Ident[51,52] value="a"
      declarations: Declaration[53,62] name="color" name[53,58] value[59,62]
        value: Ident[59,62] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (a:1) and (b:2);
@media not (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (a:1) and (b:2);@media not (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media not ((a:1) and (b:2)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (a:1) and (b:2);@media not (--m){a{color:red}}
```
