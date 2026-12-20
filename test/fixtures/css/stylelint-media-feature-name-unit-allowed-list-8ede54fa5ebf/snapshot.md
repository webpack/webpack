## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] whitespace[13,14] delim[14,15] delim[15,16] whitespace[16,17] dimension[17,21|17,19|19,21]integer right-parenthesis[21,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="media" name[1,6] block[23,25]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="<"
      value[3]: Delim[15,16] value="="
      value[4]: Whitespace[16,17] value=" "
      value[5]: Dimension[17,21] name="em" value=50 integer name[19,21] value[17,19]
    prelude[2]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (width <= 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media (width <= 50em) {}
```
