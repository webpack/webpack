## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] whitespace[11,12] ident[12,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-parenthesis[23,24] ident[24,29] right-parenthesis[29,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="media" name[1,6] block[31,33]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="only"
    prelude[2]: Whitespace[11,12] value=" "
    prelude[3]: Ident[12,18] value="screen"
    prelude[4]: Whitespace[18,19] value=" "
    prelude[5]: Ident[19,22] value="and"
    prelude[6]: Whitespace[22,23] value=" "
    prelude[7]: SimpleBlock[23,30] value="("
      value: Ident[24,29] value="color"
    prelude[8]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
@media only screen and (color) {
}

```

## prints {"mode":"copy"}: code

```
@media only screen and (color) {}
```
