## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,38] colon[38,39] whitespace[39,40] number[40,41]integer right-parenthesis[41,42] whitespace[42,43] ident[43,46] whitespace[46,47] left-parenthesis[47,48] ident[48,78] colon[78,79] whitespace[79,80] number[80,81]integer right-parenthesis[81,82] whitespace[82,83] left-curly-bracket[83,84] right-curly-bracket[84,85] end=85
```

## parses: tree

```
Stylesheet[0,85]
  rules: AtRule[0,85] name="media" name[1,6] block[83,85]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,42] value="("
      value[0]: Ident[8,38] value="-webkit-min-device-pixel-ratio"
      value[1]: Colon[38,39] value=":"
      value[2]: Whitespace[39,40] value=" "
      value[3]: Number[40,41] value=0 integer value[40,41]
    prelude[2]: Whitespace[42,43] value=" "
    prelude[3]: Ident[43,46] value="and"
    prelude[4]: Whitespace[46,47] value=" "
    prelude[5]: SimpleBlock[47,82] value="("
      value[0]: Ident[48,78] value="-webkit-max-device-pixel-ratio"
      value[1]: Colon[78,79] value=":"
      value[2]: Whitespace[79,80] value=" "
      value[3]: Number[80,81] value=2 integer value[80,81]
    prelude[6]: Whitespace[82,83] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (-webkit-min-device-pixel-ratio: 0) and (-webkit-max-device-pixel-ratio: 2) {
}

```

## prints {"mode":"copy"}: code

```
@media (-webkit-min-device-pixel-ratio: 0) and (-webkit-max-device-pixel-ratio: 2) {}
```
