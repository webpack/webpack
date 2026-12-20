## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] left-parenthesis[8,9] ident[9,14] right-parenthesis[14,15] whitespace[15,16] ident[16,18] whitespace[18,19] left-parenthesis[19,20] ident[20,26] right-parenthesis[26,27] right-parenthesis[27,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="media" name[1,6] block[29,32]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,28] value="("
      value[0]: SimpleBlock[8,15] value="("
        value: Ident[9,14] value="width"
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,18] value="or"
      value[3]: Whitespace[18,19] value=" "
      value[4]: SimpleBlock[19,27] value="("
        value: Ident[20,26] value="height"
    prelude[2]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
@media ((width) or (height)) {
}

```

## prints {"mode":"copy"}: code

```
@media ((width) or (height)) { }
```
