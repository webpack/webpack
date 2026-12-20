## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] whitespace[13,14] delim[14,15] whitespace[15,16] dimension[16,23|16,21|21,23]number right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="media" name[1,6] block[25,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,24] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="<"
      value[3]: Whitespace[15,16] value=" "
      value[4]: Dimension[16,23] name="px" value=10.01 name[21,23] value[16,21]
    prelude[2]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (width < 10.01px) {
}

```

## prints {"mode":"copy"}: code

```
@media (width < 10.01px) {}
```
