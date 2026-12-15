## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,18] whitespace[18,19] left-parenthesis[19,20] ident[20,31] whitespace[31,32] delim[32,33] whitespace[33,34] dimension[34,38|34,36|36,38]integer right-parenthesis[38,39] comma[39,40] whitespace[40,41] ident[41,48] whitespace[48,49] function[49,55|49,54] ident[55,62] colon[62,63] whitespace[63,64] ident[64,68] right-parenthesis[68,69] whitespace[69,70] left-curly-bracket[70,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: AtRule[0,72] name="container" name[1,10] block[70,72]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,18] value="foo-bar"
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: SimpleBlock[19,39] value="("
      value[0]: Ident[20,31] value="inline-size"
      value[1]: Whitespace[31,32] value=" "
      value[2]: Delim[32,33] value=">"
      value[3]: Whitespace[33,34] value=" "
      value[4]: Dimension[34,38] name="em" value=30 integer name[36,38] value[34,36]
    prelude[4]: Comma[39,40] value=","
    prelude[5]: Whitespace[40,41] value=" "
    prelude[6]: Ident[41,48] value="foo-baz"
    prelude[7]: Whitespace[48,49] value=" "
    prelude[8]: Function[49,69] name="style" name[49,54]
      value[0]: Ident[55,62] value="--large"
      value[1]: Colon[62,63] value=":"
      value[2]: Whitespace[63,64] value=" "
      value[3]: Ident[64,68] value="true"
    prelude[9]: Whitespace[69,70] value=" "
```

## prints {"mode":"beautify"}: code

```
@container foo-bar (inline-size > 30em), foo-baz style(--large: true) {
}

```

## prints {"mode":"copy"}: code

```
@container foo-bar (inline-size > 30em), foo-baz style(--large: true) {}
```
