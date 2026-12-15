## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,45] colon[45,46] number[46,47]integer delim[47,48] number[48,49]integer right-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: AtRule[0,51] name="container" name[1,10] block[30,51]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,50] block[33,50]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations: Declaration[34,49] name="grid-column" name[34,45] value[46,49]
        value[0]: Number[46,47] value=1 integer value[46,47]
        value[1]: Delim[47,48] value="/"
        value[2]: Number[48,49] value=3 integer value[48,49]
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    grid-column: 1/3;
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
@container card (width>=400px){.a{grid-column:1/3}}
```
