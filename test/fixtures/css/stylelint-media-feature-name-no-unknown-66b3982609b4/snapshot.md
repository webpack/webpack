## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,12|8,10|10,12]integer whitespace[12,13] delim[13,14] whitespace[14,15] ident[15,20] whitespace[20,21] delim[21,22] whitespace[22,23] dimension[23,27|23,25|25,27]integer right-parenthesis[27,28] whitespace[28,29] ident[29,32] whitespace[32,33] left-parenthesis[33,34] dimension[34,38|34,36|36,38]integer whitespace[38,39] delim[39,40] whitespace[40,41] ident[41,48] right-parenthesis[48,49] whitespace[49,50] left-curly-bracket[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="media" name[1,6] block[50,53]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,28] value="("
      value[0]: Dimension[8,12] name="em" value=10 integer name[10,12] value[8,10]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Delim[13,14] value="<"
      value[3]: Whitespace[14,15] value=" "
      value[4]: Ident[15,20] value="width"
      value[5]: Whitespace[20,21] value=" "
      value[6]: Delim[21,22] value="<"
      value[7]: Whitespace[22,23] value=" "
      value[8]: Dimension[23,27] name="em" value=50 integer name[25,27] value[23,25]
    prelude[2]: Whitespace[28,29] value=" "
    prelude[3]: Ident[29,32] value="and"
    prelude[4]: Whitespace[32,33] value=" "
    prelude[5]: SimpleBlock[33,49] value="("
      value[0]: Dimension[34,38] name="em" value=50 integer name[36,38] value[34,36]
      value[1]: Whitespace[38,39] value=" "
      value[2]: Delim[39,40] value="<"
      value[3]: Whitespace[40,41] value=" "
      value[4]: Ident[41,48] value="unknown"
    prelude[6]: Whitespace[49,50] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (10em < width < 50em) and (50em < unknown) {
}

```

## prints {"mode":"copy"}: code

```
@media (10em < width < 50em) and (50em < unknown) { }
```
