## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,29] colon[29,30] whitespace[30,31] dimension[31,34|31,32|32,34]integer right-parenthesis[34,35] whitespace[35,36] ident[36,39] whitespace[39,40] left-parenthesis[40,41] ident[41,46] right-parenthesis[46,47] comma[47,48] whitespace[48,49] left-parenthesis[49,50] ident[50,55] right-parenthesis[55,56] whitespace[56,57] left-curly-bracket[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: AtRule[0,59] name="media" name[1,6] block[57,59]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,35] value="("
      value[0]: Ident[19,29] value="max-weight"
      value[1]: Colon[29,30] value=":"
      value[2]: Whitespace[30,31] value=" "
      value[3]: Dimension[31,34] name="kg" value=3 integer name[32,34] value[31,32]
    prelude[6]: Whitespace[35,36] value=" "
    prelude[7]: Ident[36,39] value="and"
    prelude[8]: Whitespace[39,40] value=" "
    prelude[9]: SimpleBlock[40,47] value="("
      value: Ident[41,46] value="color"
    prelude[10]: Comma[47,48] value=","
    prelude[11]: Whitespace[48,49] value=" "
    prelude[12]: SimpleBlock[49,56] value="("
      value: Ident[50,55] value="color"
    prelude[13]: Whitespace[56,57] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (max-weight: 3kg) and (color), (color) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (max-weight: 3kg) and (color), (color) {}
```
