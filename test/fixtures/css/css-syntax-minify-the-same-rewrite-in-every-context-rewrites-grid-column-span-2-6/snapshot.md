## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,45] colon[45,46] ident[46,50] whitespace[50,51] number[51,52]integer delim[52,53] number[53,54]integer semicolon[54,55] ident[55,72] colon[72,73] number[73,74]integer right-curly-bracket[74,75] right-curly-bracket[75,76] end=76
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
      declarations[0]: Declaration[34,54] name="grid-column" name[34,45] value[46,54]
        value[0]: Ident[46,50] value="span"
        value[1]: Whitespace[50,51] value=" "
        value[2]: Number[51,52] value=2 integer value[51,52]
        value[3]: Delim[52,53] value="/"
        value[4]: Number[53,54] value=3 integer value[53,54]
      declarations[1]: Declaration[55,74] name="grid-column-start" name[55,72] value[73,74]
        value: Number[73,74] value=1 integer value[73,74]
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    grid-column: span 2/3;
    grid-column-start: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{grid-column:1/3}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{grid-column:1/3}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{grid-column:span 2/3;grid-column-start:1}}
```
