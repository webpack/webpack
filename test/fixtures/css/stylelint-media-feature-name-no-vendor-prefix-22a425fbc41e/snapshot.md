## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] number[8,9]integer whitespace[9,10] delim[10,11] whitespace[11,12] ident[12,38] whitespace[38,39] delim[39,40] whitespace[40,41] number[41,42]integer right-parenthesis[42,43] whitespace[43,44] left-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="media" name[1,6] block[44,46]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,43] value="("
      value[0]: Number[8,9] value=0 integer value[8,9]
      value[1]: Whitespace[9,10] value=" "
      value[2]: Delim[10,11] value="<"
      value[3]: Whitespace[11,12] value=" "
      value[4]: Ident[12,38] value="-webkit-device-pixel-ratio"
      value[5]: Whitespace[38,39] value=" "
      value[6]: Delim[39,40] value="<"
      value[7]: Whitespace[40,41] value=" "
      value[8]: Number[41,42] value=2 integer value[41,42]
    prelude[2]: Whitespace[43,44] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (0 < -webkit-device-pixel-ratio < 2) {
}

```

## prints {"mode":"copy"}: code

```
@media (0 < -webkit-device-pixel-ratio < 2) {}
```
