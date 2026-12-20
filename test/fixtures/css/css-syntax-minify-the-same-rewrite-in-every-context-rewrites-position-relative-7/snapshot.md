## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,40] colon[40,41] ident[41,48] semicolon[48,49] ident[49,60] colon[60,61] number[61,62]integer semicolon[62,63] ident[63,70] colon[70,71] ident[71,76] semicolon[76,77] ident[77,85] colon[85,86] ident[86,94] right-curly-bracket[94,95] right-curly-bracket[95,96] end=96
```

## parses: tree

```
Stylesheet[0,96]
  rules: AtRule[0,96] name="container" name[1,10] block[30,96]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,95] block[33,95]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations[0]: Declaration[34,48] name="cursor" name[34,40] value[41,48]
        value: Ident[41,48] value="pointer"
      declarations[1]: Declaration[49,62] name="line-height" name[49,60] value[61,62]
        value: Number[61,62] value=0 integer value[61,62]
      declarations[2]: Declaration[63,76] name="display" name[63,70] value[71,76]
        value: Ident[71,76] value="block"
      declarations[3]: Declaration[77,94] name="position" name[77,85] value[86,94]
        value: Ident[86,94] value="relative"
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    cursor: pointer;
    line-height: 0;
    display: block;
    position: relative;
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{cursor:pointer;line-height:0;display:block;position:relative}}
```
