## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] dimension[19,24|19,22|22,24]integer whitespace[24,25] delim[25,26] whitespace[26,27] ident[27,36] right-parenthesis[36,37] whitespace[37,38] left-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="media" name[1,6] block[38,40]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,37] value="("
      value[0]: Dimension[19,24] name="px" value=400 integer name[22,24] value[19,22]
      value[1]: Whitespace[24,25] value=" "
      value[2]: Delim[25,26] value="<"
      value[3]: Whitespace[26,27] value=" "
      value[4]: Ident[27,36] value="min-width"
    prelude[6]: Whitespace[37,38] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (400px < min-width) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (400px < min-width) {}
```
