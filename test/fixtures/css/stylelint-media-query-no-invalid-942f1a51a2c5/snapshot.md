## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] function[19,31|19,30] dimension[31,36|31,34|34,36]integer right-parenthesis[36,37] right-parenthesis[37,38] comma[38,39] whitespace[39,40] left-parenthesis[40,41] ident[41,50] colon[50,51] whitespace[51,52] function[52,58|52,57] ident[58,65] delim[65,66] ident[66,68] right-parenthesis[68,69] right-parenthesis[69,70] whitespace[70,71] left-curly-bracket[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: AtRule[0,73] name="media" name[1,6] block[71,73]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,38] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Function[19,37] name="fooFunction" name[19,30]
        value: Dimension[31,36] name="px" value=300 integer name[34,36] value[31,34]
    prelude[2]: Comma[38,39] value=","
    prelude[3]: Whitespace[39,40] value=" "
    prelude[4]: SimpleBlock[40,70] value="("
      value[0]: Ident[41,50] value="min-width"
      value[1]: Colon[50,51] value=":"
      value[2]: Whitespace[51,52] value=" "
      value[3]: Function[52,69] name="theme" name[52,57]
        value[0]: Ident[58,65] value="screens"
        value[1]: Delim[65,66] value="."
        value[2]: Ident[66,68] value="md"
    prelude[5]: Whitespace[70,71] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: foofunction(300px)), (min-width: theme(screens.md)) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: fooFunction(300px)), (min-width: theme(screens.md)) {}
```
