## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,26] right-parenthesis[26,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="media" name[1,6] block[28,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,27] value="("
      value: Ident[19,26] value="UNKNOWN"
    prelude[6]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (unknown) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (UNKNOWN) { }
```
