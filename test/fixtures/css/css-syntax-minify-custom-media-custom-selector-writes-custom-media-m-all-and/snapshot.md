## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,21] whitespace[21,22] ident[22,25] whitespace[25,26] left-parenthesis[26,27] ident[27,32] right-parenthesis[32,33] semicolon[33,34] at-keyword[34,40|35,40] whitespace[40,41] ident[41,47] whitespace[47,48] ident[48,51] whitespace[51,52] left-parenthesis[52,53] ident[53,56] right-parenthesis[56,57] left-curly-bracket[57,58] ident[58,59] left-curly-bracket[59,60] ident[60,65] colon[65,66] ident[66,69] right-curly-bracket[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules[0]: AtRule[0,33] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,21] value="all"
    prelude[4]: Whitespace[21,22] value=" "
    prelude[5]: Ident[22,25] value="and"
    prelude[6]: Whitespace[25,26] value=" "
    prelude[7]: SimpleBlock[26,33] value="("
      value: Ident[27,32] value="hover"
  rules[1]: AtRule[34,71] name="media" name[35,40] block[57,71]
    prelude[0]: Whitespace[40,41] value=" "
    prelude[1]: Ident[41,47] value="screen"
    prelude[2]: Whitespace[47,48] value=" "
    prelude[3]: Ident[48,51] value="and"
    prelude[4]: Whitespace[51,52] value=" "
    prelude[5]: SimpleBlock[52,57] value="("
      value: Ident[53,56] value="--m"
    rules: QualifiedRule[58,70] block[59,70]
      prelude: Ident[58,59] value="a"
      declarations: Declaration[60,69] name="color" name[60,65] value[66,69]
        value: Ident[66,69] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m all and (hover);
@media screen and (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (hover);@media screen and (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media screen and (hover){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m all and (hover);@media screen and (--m){a{color:red}}
```
