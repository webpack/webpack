## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] function[19,23|19,22] dimension[23,28|23,26|26,28]integer right-parenthesis[28,29] right-parenthesis[29,30] comma[30,31] whitespace[31,32] left-parenthesis[32,33] ident[33,42] colon[42,43] whitespace[43,44] function[44,50|44,49] ident[50,57] delim[57,58] ident[58,60] right-parenthesis[60,61] right-parenthesis[61,62] whitespace[62,63] left-curly-bracket[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: AtRule[0,65] name="media" name[1,6] block[63,65]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,30] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Function[19,29] name="var" name[19,22]
        value: Dimension[23,28] name="px" value=300 integer name[26,28] value[23,26]
    prelude[2]: Comma[30,31] value=","
    prelude[3]: Whitespace[31,32] value=" "
    prelude[4]: SimpleBlock[32,62] value="("
      value[0]: Ident[33,42] value="min-width"
      value[1]: Colon[42,43] value=":"
      value[2]: Whitespace[43,44] value=" "
      value[3]: Function[44,61] name="theme" name[44,49]
        value[0]: Ident[50,57] value="screens"
        value[1]: Delim[57,58] value="."
        value[2]: Ident[58,60] value="md"
    prelude[5]: Whitespace[62,63] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: var(300px)), (min-width: theme(screens.md)) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: var(300px)), (min-width: theme(screens.md)) {}
```
