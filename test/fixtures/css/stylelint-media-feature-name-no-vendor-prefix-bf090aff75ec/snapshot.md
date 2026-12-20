## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,38] colon[38,39] whitespace[39,40] number[40,41]integer right-parenthesis[41,42] whitespace[42,43] left-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="media" name[1,6] block[43,45]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,42] value="("
      value[0]: Ident[8,38] value="-WEBKIT-MIN-DEVICE-PIXEL-RATIO"
      value[1]: Colon[38,39] value=":"
      value[2]: Whitespace[39,40] value=" "
      value[3]: Number[40,41] value=1 integer value[40,41]
    prelude[2]: Whitespace[42,43] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (-webkit-min-device-pixel-ratio: 1) {
}

```

## prints {"mode":"copy"}: code

```
@media (-WEBKIT-MIN-DEVICE-PIXEL-RATIO: 1) {}
```
