## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,28] colon[28,29] whitespace[29,30] dimension[30,37|30,34|34,37]integer right-parenthesis[37,38] whitespace[38,39] left-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="media" name[1,6] block[39,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,38] value="("
      value[0]: Ident[19,28] value="min-width"
      value[1]: Colon[28,29] value=":"
      value[2]: Whitespace[29,30] value=" "
      value[3]: Dimension[30,37] name="khz" value=1000 integer name[34,37] value[30,34]
    prelude[6]: Whitespace[38,39] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (min-width: 1000kHz) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (min-width: 1000khz) {}
```
