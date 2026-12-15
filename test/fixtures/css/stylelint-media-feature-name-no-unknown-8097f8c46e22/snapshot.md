## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] whitespace[13,14] delim[14,15] delim[15,16] whitespace[16,17] dimension[17,22|17,20|20,22]integer right-parenthesis[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="media" name[1,6] block[24,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,23] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="<"
      value[3]: Delim[15,16] value="="
      value[4]: Whitespace[16,17] value=" "
      value[5]: Dimension[17,22] name="px" value=100 integer name[20,22] value[17,20]
    prelude[2]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (width <= 100px) {
}

```

## prints {"mode":"copy"}: code

```
@media (width <= 100px) { }
```
