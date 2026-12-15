## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,12|8,10|10,12]integer whitespace[12,13] delim[13,14] whitespace[14,15] ident[15,20] whitespace[20,21] delim[21,22] delim[22,23] whitespace[23,24] dimension[24,28|24,26|26,28]integer right-parenthesis[28,29] whitespace[29,30] left-curly-bracket[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="media" name[1,6] block[30,33]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,29] value="("
      value[0]: Dimension[8,12] name="em" value=10 integer name[10,12] value[8,10]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Delim[13,14] value="<"
      value[3]: Whitespace[14,15] value=" "
      value[4]: Ident[15,20] value="width"
      value[5]: Whitespace[20,21] value=" "
      value[6]: Delim[21,22] value="<"
      value[7]: Delim[22,23] value="="
      value[8]: Whitespace[23,24] value=" "
      value[9]: Dimension[24,28] name="em" value=50 integer name[26,28] value[24,26]
    prelude[2]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (10em < width <= 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media (10em < width <= 50em) { }
```
