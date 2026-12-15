## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,31] colon[31,32] whitespace[32,33] number[33,35]integer delim[35,36] number[36,37]integer right-parenthesis[37,38] whitespace[38,39] left-curly-bracket[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="media" name[1,6] block[39,42]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="speech"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,38] value="("
      value[0]: Ident[19,31] value="aspect-ratio"
      value[1]: Colon[31,32] value=":"
      value[2]: Whitespace[32,33] value=" "
      value[3]: Number[33,35] value=11 integer value[33,35]
      value[4]: Delim[35,36] value="/"
      value[5]: Number[36,37] value=5 integer value[36,37]
    prelude[6]: Whitespace[38,39] value=" "
```

## prints {"mode":"beautify"}: code

```
@media speech and (aspect-ratio: 11/5) {
}

```

## prints {"mode":"copy"}: code

```
@media speech and (aspect-ratio: 11/5) { }
```
