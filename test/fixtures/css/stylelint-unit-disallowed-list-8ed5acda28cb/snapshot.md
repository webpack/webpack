## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] whitespace[11,12] ident[12,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-parenthesis[23,24] ident[24,29] whitespace[29,30] delim[30,31] whitespace[31,32] percentage[32,35|32,34]integer right-parenthesis[35,36] whitespace[36,37] left-curly-bracket[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="media" name[1,6] block[37,40]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="only"
    prelude[2]: Whitespace[11,12] value=" "
    prelude[3]: Ident[12,18] value="speech"
    prelude[4]: Whitespace[18,19] value=" "
    prelude[5]: Ident[19,22] value="and"
    prelude[6]: Whitespace[22,23] value=" "
    prelude[7]: SimpleBlock[23,36] value="("
      value[0]: Ident[24,29] value="width"
      value[1]: Whitespace[29,30] value=" "
      value[2]: Delim[30,31] value=">"
      value[3]: Whitespace[31,32] value=" "
      value[4]: Percentage[32,35] value=20 integer value[32,34]
    prelude[8]: Whitespace[36,37] value=" "
```

## prints {"mode":"beautify"}: code

```
@media only speech and (width > 20%) {
}

```

## prints {"mode":"copy"}: code

```
@media only speech and (width > 20%) { }
```
