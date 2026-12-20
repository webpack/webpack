## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] colon[13,14] whitespace[14,15] number[15,16]integer whitespace[16,17] delim[17,18] whitespace[18,19] number[19,20]integer right-parenthesis[20,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="media" name[1,6] block[22,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="color"
      value[1]: Colon[13,14] value=":"
      value[2]: Whitespace[14,15] value=" "
      value[3]: Number[15,16] value=1 integer value[15,16]
      value[4]: Whitespace[16,17] value=" "
      value[5]: Delim[17,18] value="/"
      value[6]: Whitespace[18,19] value=" "
      value[7]: Number[19,20] value=1 integer value[19,20]
    prelude[2]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (color: 1 / 1) {
}

```

## prints {"mode":"copy"}: code

```
@media (color: 1 / 1) {}
```
