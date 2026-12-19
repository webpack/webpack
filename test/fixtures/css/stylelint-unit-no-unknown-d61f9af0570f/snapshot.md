## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] whitespace[13,14] delim[14,15] whitespace[15,16] dimension[16,25|16,21|21,25]number right-parenthesis[25,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="media" name[1,6] block[27,29]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,26] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="<"
      value[3]: Whitespace[15,16] value=" "
      value[4]: Dimension[16,25] name="REMS" value=10.01 name[21,25] value[16,21]
    prelude[2]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (width < 10.01rems) {
}

```

## prints {"mode":"copy"}: code

```
@media (width < 10.01REMS) {}
```
