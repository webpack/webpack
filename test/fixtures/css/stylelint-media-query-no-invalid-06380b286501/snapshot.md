## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] whitespace[11,12] left-parenthesis[12,13] ident[13,18] right-parenthesis[18,19] right-parenthesis[19,20] whitespace[20,21] ident[21,24] whitespace[24,25] left-parenthesis[25,26] ident[26,29] whitespace[29,30] left-parenthesis[30,31] ident[31,36] right-parenthesis[36,37] right-parenthesis[37,38] whitespace[38,39] left-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="media" name[1,6] block[39,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,20] value="("
      value[0]: Ident[8,11] value="not"
      value[1]: Whitespace[11,12] value=" "
      value[2]: SimpleBlock[12,19] value="("
        value: Ident[13,18] value="color"
    prelude[2]: Whitespace[20,21] value=" "
    prelude[3]: Ident[21,24] value="and"
    prelude[4]: Whitespace[24,25] value=" "
    prelude[5]: SimpleBlock[25,38] value="("
      value[0]: Ident[26,29] value="not"
      value[1]: Whitespace[29,30] value=" "
      value[2]: SimpleBlock[30,37] value="("
        value: Ident[31,36] value="hover"
    prelude[6]: Whitespace[38,39] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (not (color)) and (not (hover)) {
}

```

## prints {"mode":"copy"}: code

```
@media (not (color)) and (not (hover)) {}
```
