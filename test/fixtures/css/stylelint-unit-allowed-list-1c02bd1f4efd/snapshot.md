## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] whitespace[13,14] delim[14,15] whitespace[15,16] dimension[16,24|16,21|21,24]number right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="media" name[1,6] block[26,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="<"
      value[3]: Whitespace[15,16] value=" "
      value[4]: Dimension[16,24] name="REM" value=10.01 name[21,24] value[16,21]
    prelude[2]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (width < 10.01rem) {
}

```

## prints {"mode":"copy"}: code

```
@media (width < 10.01REM) {}
```
