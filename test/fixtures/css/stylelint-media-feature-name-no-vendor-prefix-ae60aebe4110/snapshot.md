## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,38] colon[38,39] whitespace[39,40] number[40,41]integer right-parenthesis[41,42] whitespace[42,43] left-curly-bracket[43,44] whitespace[44,45] comment[45,81|47,79|45,47]/* whitespace[81,82] right-curly-bracket[82,83] end=83
```

## parses: tree

```
Stylesheet[0,83]
  rules: AtRule[0,83] name="media" name[1,6] block[43,83]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,42] value="("
      value[0]: Ident[8,38] value="-webkit-min-device-pixel-ratio"
      value[1]: Colon[38,39] value=":"
      value[2]: Whitespace[39,40] value=" "
      value[3]: Number[40,41] value=1 integer value[40,41]
    prelude[2]: Whitespace[42,43] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (-webkit-min-device-pixel-ratio: 1) {
  /* -webkit-min-device-pixel-ratio */
}

```

## prints {"mode":"copy"}: code

```
@media (-webkit-min-device-pixel-ratio: 1) { /* -webkit-min-device-pixel-ratio */ }
```
