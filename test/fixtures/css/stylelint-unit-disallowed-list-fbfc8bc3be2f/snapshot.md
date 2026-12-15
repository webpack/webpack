## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] whitespace[11,12] ident[12,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-parenthesis[23,24] ident[24,40] whitespace[40,41] delim[41,42] whitespace[42,43] percentage[43,46|43,45]integer right-parenthesis[46,47] whitespace[47,48] left-curly-bracket[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: AtRule[0,51] name="media" name[1,6] block[48,51]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="only"
    prelude[2]: Whitespace[11,12] value=" "
    prelude[3]: Ident[12,18] value="speech"
    prelude[4]: Whitespace[18,19] value=" "
    prelude[5]: Ident[19,22] value="and"
    prelude[6]: Whitespace[22,23] value=" "
    prelude[7]: SimpleBlock[23,47] value="("
      value[0]: Ident[24,40] value="max-device-width"
      value[1]: Whitespace[40,41] value=" "
      value[2]: Delim[41,42] value=">"
      value[3]: Whitespace[42,43] value=" "
      value[4]: Percentage[43,46] value=20 integer value[43,45]
    prelude[8]: Whitespace[47,48] value=" "
```

## prints {"mode":"beautify"}: code

```
@media only speech and (max-device-width > 20%) {
}

```

## prints {"mode":"copy"}: code

```
@media only speech and (max-device-width > 20%) { }
```
