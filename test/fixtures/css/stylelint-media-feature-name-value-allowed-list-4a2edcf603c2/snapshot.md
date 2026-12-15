## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,29] colon[29,30] whitespace[30,31] dimension[31,39|31,35|35,39]number right-parenthesis[39,40] whitespace[40,41] left-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="media" name[1,6] block[41,43]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,40] value="("
      value[0]: Ident[19,29] value="resolution"
      value[1]: Colon[29,30] value=":"
      value[2]: Whitespace[30,31] value=" "
      value[3]: Dimension[31,39] name="dpcm" value=10.1 name[35,39] value[31,35]
    prelude[6]: Whitespace[40,41] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (resolution: 10.1dpcm) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (resolution: 10.1dpcm) {}
```
