## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,43] colon[43,44] number[44,45]integer delim[45,46] number[46,47]integer semicolon[47,48] ident[48,53] colon[53,54] ident[54,57] semicolon[57,58] ident[58,72] colon[72,73] number[73,74]integer right-curly-bracket[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: AtRule[0,76] name="container" name[1,10] block[30,76]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,75] block[33,75]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations[0]: Declaration[34,47] name="grid-area" name[34,43] value[44,47]
        value[0]: Number[44,45] value=1 integer value[44,45]
        value[1]: Delim[45,46] value="/"
        value[2]: Number[46,47] value=1 integer value[46,47]
      declarations[1]: Declaration[48,57] name="color" name[48,53] value[54,57]
        value: Ident[54,57] value="red"
      declarations[2]: Declaration[58,74] name="grid-row-start" name[58,72] value[73,74]
        value: Number[73,74] value=2 integer value[73,74]
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    grid-area: 1/1;
    color: red;
    grid-row-start: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{color:red;grid-area:2/1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{color:red;grid-area:2/1}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{grid-area:1/1;color:red;grid-row-start:2}}
```
