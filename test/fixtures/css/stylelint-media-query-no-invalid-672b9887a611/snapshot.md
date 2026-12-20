## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] function[19,23|19,22] dimension[23,28|23,26|26,28]integer right-parenthesis[28,29] whitespace[29,30] ident[30,32] whitespace[32,33] function[33,39|33,38] ident[39,46] delim[46,47] ident[47,49] right-parenthesis[49,50] right-parenthesis[50,51] whitespace[51,52] left-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: AtRule[0,54] name="media" name[1,6] block[52,54]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,51] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Function[19,29] name="var" name[19,22]
        value: Dimension[23,28] name="px" value=300 integer name[26,28] value[23,26]
      value[4]: Whitespace[29,30] value=" "
      value[5]: Ident[30,32] value="or"
      value[6]: Whitespace[32,33] value=" "
      value[7]: Function[33,50] name="theme" name[33,38]
        value[0]: Ident[39,46] value="screens"
        value[1]: Delim[46,47] value="."
        value[2]: Ident[47,49] value="md"
    prelude[2]: Whitespace[51,52] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: var(300px) or theme(screens.md)) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: var(300px) or theme(screens.md)) {}
```
