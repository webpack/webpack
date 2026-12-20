## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-parenthesis[15,16] ident[16,27] whitespace[27,28] delim[28,29] whitespace[29,30] dimension[30,34|30,32|32,34]integer right-parenthesis[34,35] comma[35,36] whitespace[36,37] ident[37,40] whitespace[40,41] function[41,47|41,46] ident[47,54] colon[54,55] whitespace[55,56] ident[56,60] right-parenthesis[60,61] whitespace[61,62] left-curly-bracket[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: AtRule[0,64] name="container" name[1,10] block[62,64]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="bar"
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: SimpleBlock[15,35] value="("
      value[0]: Ident[16,27] value="inline-size"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Delim[28,29] value=">"
      value[3]: Whitespace[29,30] value=" "
      value[4]: Dimension[30,34] name="em" value=30 integer name[32,34] value[30,32]
    prelude[4]: Comma[35,36] value=","
    prelude[5]: Whitespace[36,37] value=" "
    prelude[6]: Ident[37,40] value="baz"
    prelude[7]: Whitespace[40,41] value=" "
    prelude[8]: Function[41,61] name="style" name[41,46]
      value[0]: Ident[47,54] value="--large"
      value[1]: Colon[54,55] value=":"
      value[2]: Whitespace[55,56] value=" "
      value[3]: Ident[56,60] value="true"
    prelude[9]: Whitespace[61,62] value=" "
```

## prints {"mode":"beautify"}: code

```
@container bar (inline-size > 30em), baz style(--large: true) {
}

```

## prints {"mode":"copy"}: code

```
@container bar (inline-size > 30em), baz style(--large: true) {}
```
