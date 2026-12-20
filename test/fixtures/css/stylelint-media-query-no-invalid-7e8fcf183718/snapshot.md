## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] left-parenthesis[11,12] ident[12,17] whitespace[17,18] delim[18,19] delim[19,20] whitespace[20,21] dimension[21,27|21,25|25,27]integer right-parenthesis[27,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="media" name[1,6] block[29,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="not"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: SimpleBlock[11,28] value="("
      value[0]: Ident[12,17] value="width"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Delim[18,19] value="<"
      value[3]: Delim[19,20] value="="
      value[4]: Whitespace[20,21] value=" "
      value[5]: Dimension[21,27] name="px" value=-100 integer name[25,27] value[21,25]
    prelude[4]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
@media not (width <= -100px) {
}

```

## prints {"mode":"copy"}: code

```
@media not (width <= -100px) {}
```
