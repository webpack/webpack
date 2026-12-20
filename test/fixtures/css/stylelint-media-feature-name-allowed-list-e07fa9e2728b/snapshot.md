## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,12|8,10|10,12]integer whitespace[12,13] delim[13,14] whitespace[14,15] ident[15,20] right-parenthesis[20,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="media" name[1,6] block[22,25]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Dimension[8,12] name="em" value=50 integer name[10,12] value[8,10]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Delim[13,14] value="<"
      value[3]: Whitespace[14,15] value=" "
      value[4]: Ident[15,20] value="width"
    prelude[2]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (50em < width) {
}

```

## prints {"mode":"copy"}: code

```
@media (50em < width) { }
```
