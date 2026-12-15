## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] whitespace[11,12] left-parenthesis[12,13] ident[13,18] right-parenthesis[18,19] whitespace[19,20] ident[20,23] whitespace[23,24] left-parenthesis[24,25] ident[25,30] right-parenthesis[30,31] right-parenthesis[31,32] whitespace[32,33] left-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="media" name[1,6] block[33,35]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,32] value="("
      value[0]: Ident[8,11] value="not"
      value[1]: Whitespace[11,12] value=" "
      value[2]: SimpleBlock[12,19] value="("
        value: Ident[13,18] value="color"
      value[3]: Whitespace[19,20] value=" "
      value[4]: Ident[20,23] value="and"
      value[5]: Whitespace[23,24] value=" "
      value[6]: SimpleBlock[24,31] value="("
        value: Ident[25,30] value="hover"
    prelude[2]: Whitespace[32,33] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (not (color) and (hover)) {
}

```

## prints {"mode":"copy"}: code

```
@media (not (color) and (hover)) {}
```
