## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,8] left-parenthesis[8,9] ident[9,36] colon[36,37] whitespace[37,38] number[38,39]integer right-parenthesis[39,40] whitespace[40,41] left-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="media" name[1,6] block[41,43]
    prelude[0]: Whitespace[6,8] value="\n\t"
    prelude[1]: SimpleBlock[8,40] value="("
      value[0]: Ident[9,36] value="min--moz-device-pixel-ratio"
      value[1]: Colon[36,37] value=":"
      value[2]: Whitespace[37,38] value=" "
      value[3]: Number[38,39] value=1 integer value[38,39]
    prelude[2]: Whitespace[40,41] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min--moz-device-pixel-ratio: 1) {
}

```

## prints {"mode":"copy"}: code

```
@media
	(min--moz-device-pixel-ratio: 1) {}
```
