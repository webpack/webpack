## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,26] colon[26,27] whitespace[27,28] number[28,29]integer right-parenthesis[29,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="media" name[1,6] block[31,33]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,30] value="("
      value[0]: Ident[8,26] value="device-pixel-ratio"
      value[1]: Colon[26,27] value=":"
      value[2]: Whitespace[27,28] value=" "
      value[3]: Number[28,29] value=2 integer value[28,29]
    prelude[2]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (device-pixel-ratio: 2) {
}

```

## prints {"mode":"copy"}: code

```
@media (device-pixel-ratio: 2) {}
```
