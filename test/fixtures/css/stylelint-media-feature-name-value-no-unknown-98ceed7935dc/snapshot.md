## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] whitespace[19,20] ident[20,39] whitespace[39,40] colon[40,41] whitespace[41,43] dimension[43,48|43,44|44,48]integer whitespace[48,49] right-parenthesis[49,50] whitespace[50,51] left-curly-bracket[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="media" name[1,6] block[51,53]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,50] value="("
      value[0]: Whitespace[19,20] value=" "
      value[1]: Ident[20,39] value="-moz-min-resolution"
      value[2]: Whitespace[39,40] value=" "
      value[3]: Colon[40,41] value=":"
      value[4]: Whitespace[41,43] value="  "
      value[5]: Dimension[43,48] name="dpcm" value=2 integer name[44,48] value[43,44]
      value[6]: Whitespace[48,49] value=" "
    prelude[6]: Whitespace[50,51] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (-moz-min-resolution : 2dpcm) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and ( -moz-min-resolution :  2dpcm ) {}
```
