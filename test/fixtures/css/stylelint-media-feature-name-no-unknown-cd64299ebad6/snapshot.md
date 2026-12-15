## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-parenthesis[15,16] ident[16,26] right-parenthesis[26,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="media" name[1,6] block[28,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,14] value="and"
    prelude[4]: Whitespace[14,15] value=" "
    prelude[5]: SimpleBlock[15,27] value="("
      value: Ident[16,26] value="monochrome"
    prelude[6]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
@media all and (monochrome) {
}

```

## prints {"mode":"copy"}: code

```
@media all and (monochrome) { }
```
