## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,12|8,10|10,12]integer whitespace[12,13] delim[13,14] whitespace[14,15] ident[15,27] whitespace[27,28] delim[28,29] delim[29,30] whitespace[30,31] dimension[31,35|31,33|33,35]integer right-parenthesis[35,36] whitespace[36,37] left-curly-bracket[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="media" name[1,6] block[37,40]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,36] value="("
      value[0]: Dimension[8,12] name="em" value=10 integer name[10,12] value[8,10]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Delim[13,14] value="<"
      value[3]: Whitespace[14,15] value=" "
      value[4]: Ident[15,27] value="my-max-width"
      value[5]: Whitespace[27,28] value=" "
      value[6]: Delim[28,29] value="<"
      value[7]: Delim[29,30] value="="
      value[8]: Whitespace[30,31] value=" "
      value[9]: Dimension[31,35] name="em" value=50 integer name[33,35] value[31,33]
    prelude[2]: Whitespace[36,37] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (10em < my-max-width <= 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media (10em < my-max-width <= 50em) { }
```
