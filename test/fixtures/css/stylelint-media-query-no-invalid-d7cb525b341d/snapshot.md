## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] right-parenthesis[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] left-parenthesis[19,20] ident[20,25] right-parenthesis[25,26] whitespace[26,27] ident[27,29] whitespace[29,30] left-parenthesis[30,31] ident[31,36] right-parenthesis[36,37] whitespace[37,38] left-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="media" name[1,6] block[38,40]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value: Ident[8,13] value="color"
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: Ident[15,18] value="and"
    prelude[4]: Whitespace[18,19] value=" "
    prelude[5]: SimpleBlock[19,26] value="("
      value: Ident[20,25] value="hover"
    prelude[6]: Whitespace[26,27] value=" "
    prelude[7]: Ident[27,29] value="or"
    prelude[8]: Whitespace[29,30] value=" "
    prelude[9]: SimpleBlock[30,37] value="("
      value: Ident[31,36] value="width"
    prelude[10]: Whitespace[37,38] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (color) and (hover) or (width) {
}

```

## prints {"mode":"copy"}: code

```
@media (color) and (hover) or (width) {}
```
