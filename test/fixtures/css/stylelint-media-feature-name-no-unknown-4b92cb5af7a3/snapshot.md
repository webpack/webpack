## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,15] whitespace[15,16] delim[16,17] delim[17,18] whitespace[18,19] dimension[19,23|19,21|21,23]integer right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="media" name[1,6] block[25,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,24] value="("
      value[0]: Ident[8,15] value="UNKNOWN"
      value[1]: Whitespace[15,16] value=" "
      value[2]: Delim[16,17] value=">"
      value[3]: Delim[17,18] value="="
      value[4]: Whitespace[18,19] value=" "
      value[5]: Dimension[19,23] name="em" value=50 integer name[21,23] value[19,21]
    prelude[2]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (unknown >= 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media (UNKNOWN >= 50em) { }
```
