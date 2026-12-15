## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] function[19,25|19,24] ident[25,32] delim[32,33] ident[33,35] right-parenthesis[35,36] whitespace[36,37] ident[37,40] whitespace[40,41] function[41,53|41,52] dimension[53,58|53,56|56,58]integer right-parenthesis[58,59] right-parenthesis[59,60] whitespace[60,61] left-curly-bracket[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: AtRule[0,63] name="media" name[1,6] block[61,63]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,60] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Function[19,36] name="theme" name[19,24]
        value[0]: Ident[25,32] value="screens"
        value[1]: Delim[32,33] value="."
        value[2]: Ident[33,35] value="md"
      value[4]: Whitespace[36,37] value=" "
      value[5]: Ident[37,40] value="and"
      value[6]: Whitespace[40,41] value=" "
      value[7]: Function[41,59] name="fooFunction" name[41,52]
        value: Dimension[53,58] name="px" value=300 integer name[56,58] value[53,56]
    prelude[2]: Whitespace[60,61] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: theme(screens.md) and foofunction(300px)) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: theme(screens.md) and fooFunction(300px)) {}
```
