## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] whitespace[24,25] delim[25,26] delim[26,27] whitespace[27,28] dimension[28,35|28,32|32,35]integer right-parenthesis[35,36] whitespace[36,37] left-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="media" name[1,6] block[37,39]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,36] value="("
      value[0]: Ident[19,24] value="width"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Delim[25,26] value="<"
      value[3]: Delim[26,27] value="="
      value[4]: Whitespace[27,28] value=" "
      value[5]: Dimension[28,35] name="khz" value=1000 integer name[32,35] value[28,32]
    prelude[6]: Whitespace[36,37] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (width <= 1000kHz) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (width <= 1000khz) {}
```
