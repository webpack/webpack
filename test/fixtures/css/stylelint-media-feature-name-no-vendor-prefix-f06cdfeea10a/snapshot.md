## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,35] colon[35,36] whitespace[36,37] number[37,38]integer right-parenthesis[38,39] whitespace[39,40] left-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="media" name[1,6] block[40,42]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,39] value="("
      value[0]: Ident[8,35] value="min--moz-device-pixel-ratio"
      value[1]: Colon[35,36] value=":"
      value[2]: Whitespace[36,37] value=" "
      value[3]: Number[37,38] value=1 integer value[37,38]
    prelude[2]: Whitespace[39,40] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min--moz-device-pixel-ratio: 1) {
}

```

## prints {"mode":"copy"}: code

```
@media (min--moz-device-pixel-ratio: 1) {}
```
