## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,38] colon[38,39] whitespace[39,40] number[40,42]integer delim[42,43] number[43,44]integer right-parenthesis[44,45] whitespace[45,46] left-curly-bracket[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="media" name[1,6] block[46,49]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="speech"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,45] value="("
      value[0]: Ident[19,38] value="device-aspect-ratio"
      value[1]: Colon[38,39] value=":"
      value[2]: Whitespace[39,40] value=" "
      value[3]: Number[40,42] value=16 integer value[40,42]
      value[4]: Delim[42,43] value="/"
      value[5]: Number[43,44] value=9 integer value[43,44]
    prelude[6]: Whitespace[45,46] value=" "
```

## prints {"mode":"beautify"}: code

```
@media speech and (device-aspect-ratio: 16/9) {
}

```

## prints {"mode":"copy"}: code

```
@media speech and (device-aspect-ratio: 16/9) { }
```
