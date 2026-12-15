## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,14] whitespace[14,15] delim[15,16] delim[16,17] whitespace[17,18] dimension[18,22|18,20|20,22]integer right-parenthesis[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="media" name[1,6] block[24,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,23] value="("
      value[0]: Ident[8,14] value="height"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Delim[15,16] value="<"
      value[3]: Delim[16,17] value="="
      value[4]: Whitespace[17,18] value=" "
      value[5]: Dimension[18,22] name="em" value=50 integer name[20,22] value[18,20]
    prelude[2]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (height <= 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media (height <= 50em) { }
```
