## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] function[19,25|19,24] ident[25,32] delim[32,33] ident[33,35] right-parenthesis[35,36] right-parenthesis[36,37] whitespace[37,38] left-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="media" name[1,6] block[38,40]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,37] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Function[19,36] name="theme" name[19,24]
        value[0]: Ident[25,32] value="screens"
        value[1]: Delim[32,33] value="."
        value[2]: Ident[33,35] value="md"
    prelude[2]: Whitespace[37,38] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: theme(screens.md)) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: theme(screens.md)) {}
```
