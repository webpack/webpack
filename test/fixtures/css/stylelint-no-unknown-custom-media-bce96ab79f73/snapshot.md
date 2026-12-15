## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,22] whitespace[22,23] left-parenthesis[23,24] ident[24,29] right-parenthesis[29,30] comma[30,31] whitespace[31,32] left-parenthesis[32,33] ident[33,38] right-parenthesis[38,39] semicolon[39,40] whitespace[40,41] at-keyword[41,47|42,47] whitespace[47,48] left-parenthesis[48,49] ident[49,57] right-parenthesis[57,58] whitespace[58,59] ident[59,62] whitespace[62,63] left-parenthesis[63,64] ident[64,69] whitespace[69,70] delim[70,71] whitespace[71,72] dimension[72,78|72,76|76,78]integer right-parenthesis[78,79] whitespace[79,80] left-curly-bracket[80,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules[0]: AtRule[0,39] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,22] value="--modern"
    prelude[2]: Whitespace[22,23] value=" "
    prelude[3]: SimpleBlock[23,30] value="("
      value: Ident[24,29] value="color"
    prelude[4]: Comma[30,31] value=","
    prelude[5]: Whitespace[31,32] value=" "
    prelude[6]: SimpleBlock[32,39] value="("
      value: Ident[33,38] value="hover"
  rules[1]: AtRule[41,82] name="media" name[42,47] block[80,82]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: SimpleBlock[48,58] value="("
      value: Ident[49,57] value="--modern"
    prelude[2]: Whitespace[58,59] value=" "
    prelude[3]: Ident[59,62] value="and"
    prelude[4]: Whitespace[62,63] value=" "
    prelude[5]: SimpleBlock[63,79] value="("
      value[0]: Ident[64,69] value="width"
      value[1]: Whitespace[69,70] value=" "
      value[2]: Delim[70,71] value=">"
      value[3]: Whitespace[71,72] value=" "
      value[4]: Dimension[72,78] name="px" value=1024 integer name[76,78] value[72,76]
    prelude[6]: Whitespace[79,80] value=" "
```

## prints {"mode":"beautify"}: code

```
@custom-media --modern (color), (hover);
@media (--modern) and (width > 1024px) {
}

```

## prints {"mode":"minify"}: code

```
@custom-media --modern (color),(hover);
```

## prints {"mode":"copy"}: code

```
@custom-media --modern (color), (hover);
@media (--modern) and (width > 1024px) {}
```
