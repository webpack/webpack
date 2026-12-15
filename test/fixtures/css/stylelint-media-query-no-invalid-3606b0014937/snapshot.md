## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] whitespace[11,12] left-parenthesis[12,13] ident[13,18] right-parenthesis[18,19] right-parenthesis[19,20] whitespace[20,21] ident[21,23] whitespace[23,24] left-parenthesis[24,25] ident[25,30] right-parenthesis[30,31] whitespace[31,32] left-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="media" name[1,6] block[32,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,20] value="("
      value[0]: Ident[8,11] value="not"
      value[1]: Whitespace[11,12] value=" "
      value[2]: SimpleBlock[12,19] value="("
        value: Ident[13,18] value="color"
    prelude[2]: Whitespace[20,21] value=" "
    prelude[3]: Ident[21,23] value="or"
    prelude[4]: Whitespace[23,24] value=" "
    prelude[5]: SimpleBlock[24,31] value="("
      value: Ident[25,30] value="hover"
    prelude[6]: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (not (color)) or (hover) {
}

```

## prints {"mode":"copy"}: code

```
@media (not (color)) or (hover) {}
```
