## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,38] colon[38,39] number[39,40]integer right-parenthesis[40,41] left-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="media" name[1,6] block[41,43]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,41] value="("
      value[0]: Ident[8,38] value="-webkit-min-device-pixel-ratio"
      value[1]: Colon[38,39] value=":"
      value[2]: Number[39,40] value=2 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
@media (-webkit-min-device-pixel-ratio: 2) {
}

```

## prints {"mode":"copy"}: code

```
@media (-webkit-min-device-pixel-ratio:2){}
```
