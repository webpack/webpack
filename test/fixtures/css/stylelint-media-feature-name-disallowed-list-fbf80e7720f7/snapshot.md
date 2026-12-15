## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,12|8,10|10,12]integer whitespace[12,13] delim[13,14] whitespace[14,15] ident[15,24] whitespace[24,25] delim[25,26] delim[26,27] whitespace[27,28] dimension[28,32|28,30|30,32]integer right-parenthesis[32,33] whitespace[33,34] ident[34,37] whitespace[37,38] left-parenthesis[38,39] ident[39,44] whitespace[44,45] delim[45,46] whitespace[46,47] dimension[47,51|47,49|49,51]integer right-parenthesis[51,52] whitespace[52,53] left-curly-bracket[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: AtRule[0,56] name="media" name[1,6] block[53,56]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,33] value="("
      value[0]: Dimension[8,12] name="em" value=10 integer name[10,12] value[8,10]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Delim[13,14] value="<"
      value[3]: Whitespace[14,15] value=" "
      value[4]: Ident[15,24] value="max-width"
      value[5]: Whitespace[24,25] value=" "
      value[6]: Delim[25,26] value="<"
      value[7]: Delim[26,27] value="="
      value[8]: Whitespace[27,28] value=" "
      value[9]: Dimension[28,32] name="em" value=50 integer name[30,32] value[28,30]
    prelude[2]: Whitespace[33,34] value=" "
    prelude[3]: Ident[34,37] value="and"
    prelude[4]: Whitespace[37,38] value=" "
    prelude[5]: SimpleBlock[38,52] value="("
      value[0]: Ident[39,44] value="width"
      value[1]: Whitespace[44,45] value=" "
      value[2]: Delim[45,46] value=">"
      value[3]: Whitespace[46,47] value=" "
      value[4]: Dimension[47,51] name="em" value=50 integer name[49,51] value[47,49]
    prelude[6]: Whitespace[52,53] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (10em < max-width <= 50em) and (width > 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media (10em < max-width <= 50em) and (width > 50em) { }
```
