## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,28] whitespace[28,29] delim[29,30] delim[30,31] whitespace[31,32] dimension[32,37|32,35|35,37]integer right-parenthesis[37,38] whitespace[38,39] left-curly-bracket[39,40] right-curly-bracket[40,41] end=41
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
      value[1]: Whitespace[28,29] value=" "
      value[2]: Delim[29,30] value="<"
      value[3]: Delim[30,31] value="="
      value[4]: Whitespace[31,32] value=" "
      value[5]: Dimension[32,37] name="px" value=768 integer name[35,37] value[32,35]
    prelude[6]: Whitespace[38,39] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (min-width <= 768px) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (min-width <= 768px) {}
```
