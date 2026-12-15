## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,9] left-parenthesis[9,10] ident[10,35] colon[35,36] whitespace[36,37] number[37,38]integer delim[38,39] number[39,40]integer right-parenthesis[40,41] whitespace[41,42] left-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="media" name[1,6] block[42,44]
    prelude[0]: Whitespace[6,9] value="   "
    prelude[1]: SimpleBlock[9,41] value="("
      value[0]: Ident[10,35] value="-o-max-device-pixel-ratio"
      value[1]: Colon[35,36] value=":"
      value[2]: Whitespace[36,37] value=" "
      value[3]: Number[37,38] value=1 integer value[37,38]
      value[4]: Delim[38,39] value="/"
      value[5]: Number[39,40] value=1 integer value[39,40]
    prelude[2]: Whitespace[41,42] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (-o-max-device-pixel-ratio: 1/1) {
}

```

## prints {"mode":"copy"}: code

```
@media   (-o-max-device-pixel-ratio: 1/1) {}
```
