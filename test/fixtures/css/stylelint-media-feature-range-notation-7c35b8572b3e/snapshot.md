## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,11|8,9|9,11]integer whitespace[11,12] delim[12,13] delim[13,14] whitespace[14,15] ident[15,20] whitespace[20,21] delim[21,22] delim[22,23] whitespace[23,24] dimension[24,27|24,25|25,27]integer right-parenthesis[27,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="media" name[1,6] block[29,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,28] value="("
      value[0]: Dimension[8,11] name="px" value=1 integer name[9,11] value[8,9]
      value[1]: Whitespace[11,12] value=" "
      value[2]: Delim[12,13] value="<"
      value[3]: Delim[13,14] value="="
      value[4]: Whitespace[14,15] value=" "
      value[5]: Ident[15,20] value="width"
      value[6]: Whitespace[20,21] value=" "
      value[7]: Delim[21,22] value="<"
      value[8]: Delim[22,23] value="="
      value[9]: Whitespace[23,24] value=" "
      value[10]: Dimension[24,27] name="px" value=2 integer name[25,27] value[24,25]
    prelude[2]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (1px <= width <= 2px) {
}

```

## prints {"mode":"copy"}: code

```
@media (1px <= width <= 2px) {}
```
