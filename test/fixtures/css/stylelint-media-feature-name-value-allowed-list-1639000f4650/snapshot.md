## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,37] colon[37,38] whitespace[38,39] dimension[39,47|39,43|43,47]number right-parenthesis[47,48] whitespace[48,49] left-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: AtRule[0,51] name="media" name[1,6] block[49,51]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,48] value="("
      value[0]: Ident[19,37] value="-webkit-resolution"
      value[1]: Colon[37,38] value=":"
      value[2]: Whitespace[38,39] value=" "
      value[3]: Dimension[39,47] name="dpcm" value=10.1 name[43,47] value[39,43]
    prelude[6]: Whitespace[48,49] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (-webkit-resolution: 10.1dpcm) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (-webkit-resolution: 10.1dpcm) {}
```
