## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,12|8,10|10,12]integer whitespace[12,13] delim[13,14] whitespace[14,15] ident[15,23] whitespace[23,24] delim[24,25] delim[25,26] whitespace[26,27] dimension[27,31|27,29|29,31]integer right-parenthesis[31,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="media" name[1,6] block[33,36]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,32] value="("
      value[0]: Dimension[8,12] name="em" value=10 integer name[10,12] value[8,10]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Delim[13,14] value="<"
      value[3]: Whitespace[14,15] value=" "
      value[4]: Ident[15,23] value="my-width"
      value[5]: Whitespace[23,24] value=" "
      value[6]: Delim[24,25] value="<"
      value[7]: Delim[25,26] value="="
      value[8]: Whitespace[26,27] value=" "
      value[9]: Dimension[27,31] name="em" value=50 integer name[29,31] value[27,29]
    prelude[2]: Whitespace[32,33] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (10em < my-width <= 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media (10em < my-width <= 50em) { }
```
