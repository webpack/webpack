## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,14] whitespace[14,15] delim[15,16] delim[16,17] whitespace[17,18] dimension[18,24|18,22|22,24]integer right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="media" name[1,6] block[26,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,14] value="height"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Delim[15,16] value="<"
      value[3]: Delim[16,17] value="="
      value[4]: Whitespace[17,18] value=" "
      value[5]: Dimension[18,24] name="px" value=1000 integer name[22,24] value[18,22]
    prelude[2]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (height <= 1000px) {
}

```

## prints {"mode":"copy"}: code

```
@media (height <= 1000px) {}
```
