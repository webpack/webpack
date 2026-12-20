## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] function[19,25|19,24] ident[25,32] delim[32,33] ident[33,35] right-parenthesis[35,36] whitespace[36,37] ident[37,40] whitespace[40,41] function[41,45|41,44] dimension[45,50|45,48|48,50]integer right-parenthesis[50,51] right-parenthesis[51,52] whitespace[52,53] left-curly-bracket[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: AtRule[0,55] name="media" name[1,6] block[53,55]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,52] value="("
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
      value[7]: Function[41,51] name="var" name[41,44]
        value: Dimension[45,50] name="px" value=300 integer name[48,50] value[45,48]
    prelude[2]: Whitespace[52,53] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: theme(screens.md) and var(300px)) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: theme(screens.md) and var(300px)) {}
```
