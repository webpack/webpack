## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,42] colon[42,43] ident[43,51] semicolon[51,52] ident[52,59] colon[59,60] ident[60,65] semicolon[65,66] ident[66,72] colon[72,73] ident[73,80] semicolon[80,81] ident[81,92] colon[92,93] number[93,94]integer right-curly-bracket[94,95] right-curly-bracket[95,96] end=96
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
      declarations[0]: Declaration[34,51] name="position" name[34,42] value[43,51]
        value: Ident[43,51] value="relative"
      declarations[1]: Declaration[52,65] name="display" name[52,59] value[60,65]
        value: Ident[60,65] value="block"
      declarations[2]: Declaration[66,80] name="cursor" name[66,72] value[73,80]
        value: Ident[73,80] value="pointer"
      declarations[3]: Declaration[81,94] name="line-height" name[81,92] value[93,94]
        value: Number[93,94] value=0 integer value[93,94]
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    position: relative;
    display: block;
    cursor: pointer;
    line-height: 0;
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
@container card (width>=400px){.a{position:relative;display:block;cursor:pointer;line-height:0}}
```
