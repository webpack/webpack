## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] right-parenthesis[13,14] whitespace[14,15] ident[15,17] whitespace[17,18] left-parenthesis[18,19] ident[19,25] right-parenthesis[25,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="media" name[1,6] block[27,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value: Ident[8,13] value="width"
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: Ident[15,17] value="or"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,26] value="("
      value: Ident[19,25] value="height"
    prelude[6]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (width) or (height) {
}

```

## prints {"mode":"copy"}: code

```
@media (width) or (height) { }
```
