## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,24] colon[24,25] whitespace[25,26] ident[26,39] right-parenthesis[39,40] whitespace[40,41] left-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="media" name[1,6] block[41,43]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,40] value="("
      value[0]: Ident[8,24] value="prefers-contrast"
      value[1]: Colon[24,25] value=":"
      value[2]: Whitespace[25,26] value=" "
      value[3]: Ident[26,39] value="no-preference"
    prelude[2]: Whitespace[40,41] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (prefers-contrast: no-preference) {
}

```

## prints {"mode":"copy"}: code

```
@media (prefers-contrast: no-preference) {}
```
