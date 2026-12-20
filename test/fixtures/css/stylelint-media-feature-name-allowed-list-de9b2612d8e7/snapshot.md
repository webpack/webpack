## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] whitespace[17,18] delim[18,19] delim[19,20] whitespace[20,21] dimension[21,25|21,23|23,25]integer right-parenthesis[25,26] whitespace[26,27] ident[27,30] whitespace[30,31] left-parenthesis[31,32] dimension[32,36|32,34|34,36]integer whitespace[36,37] delim[37,38] whitespace[38,39] ident[39,48] whitespace[48,49] delim[49,50] whitespace[50,51] dimension[51,55|51,53|53,55]integer right-parenthesis[55,56] whitespace[56,57] left-curly-bracket[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: AtRule[0,60] name="media" name[1,6] block[57,60]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,26] value="("
      value[0]: Ident[8,17] value="max-width"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Delim[18,19] value="<"
      value[3]: Delim[19,20] value="="
      value[4]: Whitespace[20,21] value=" "
      value[5]: Dimension[21,25] name="em" value=50 integer name[23,25] value[21,23]
    prelude[2]: Whitespace[26,27] value=" "
    prelude[3]: Ident[27,30] value="and"
    prelude[4]: Whitespace[30,31] value=" "
    prelude[5]: SimpleBlock[31,56] value="("
      value[0]: Dimension[32,36] name="em" value=10 integer name[34,36] value[32,34]
      value[1]: Whitespace[36,37] value=" "
      value[2]: Delim[37,38] value="<"
      value[3]: Whitespace[38,39] value=" "
      value[4]: Ident[39,48] value="min-width"
      value[5]: Whitespace[48,49] value=" "
      value[6]: Delim[49,50] value="<"
      value[7]: Whitespace[50,51] value=" "
      value[8]: Dimension[51,55] name="em" value=50 integer name[53,55] value[51,53]
    prelude[6]: Whitespace[56,57] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (max-width <= 50em) and (10em < min-width < 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media (max-width <= 50em) and (10em < min-width < 50em) { }
```
