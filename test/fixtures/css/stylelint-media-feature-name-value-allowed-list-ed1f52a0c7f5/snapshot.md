## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,41] colon[41,42] whitespace[42,44] dimension[44,48|44,45|45,48]integer right-parenthesis[48,49] whitespace[49,50] left-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: AtRule[0,52] name="media" name[1,6] block[50,52]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,49] value="("
      value[0]: Ident[19,41] value="-webkit-min-resolution"
      value[1]: Colon[41,42] value=":"
      value[2]: Whitespace[42,44] value="  "
      value[3]: Dimension[44,48] name="dpi" value=2 integer name[45,48] value[44,45]
    prelude[6]: Whitespace[49,50] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (-webkit-min-resolution: 2dpi) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (-webkit-min-resolution:  2dpi) {}
```
