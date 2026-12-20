## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,11|8,9|9,11]integer whitespace[11,12] delim[12,13] whitespace[13,14] ident[14,19] whitespace[19,20] delim[20,21] delim[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer right-parenthesis[26,27] whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="media" name[1,6] block[28,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,27] value="("
      value[0]: Dimension[8,11] name="px" value=1 integer name[9,11] value[8,9]
      value[1]: Whitespace[11,12] value=" "
      value[2]: Delim[12,13] value="<"
      value[3]: Whitespace[13,14] value=" "
      value[4]: Ident[14,19] value="width"
      value[5]: Whitespace[19,20] value=" "
      value[6]: Delim[20,21] value="<"
      value[7]: Delim[21,22] value="="
      value[8]: Whitespace[22,23] value=" "
      value[9]: Dimension[23,26] name="px" value=2 integer name[24,26] value[23,24]
    prelude[2]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (1px < width <= 2px) {
}

```

## prints {"mode":"copy"}: code

```
@media (1px < width <= 2px) {}
```
