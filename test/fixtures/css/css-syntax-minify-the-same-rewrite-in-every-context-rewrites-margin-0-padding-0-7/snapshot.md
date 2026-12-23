## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,40] colon[40,41] number[41,42]integer whitespace[42,43] number[43,44]integer whitespace[44,45] number[45,46]integer dimension[46,51|46,49|49,51]integer semicolon[51,52] ident[52,59] colon[59,60] number[60,61]integer semicolon[61,62] ident[62,72] colon[72,73] ident[73,77] right-curly-bracket[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: AtRule[0,79] name="container" name[1,10] block[30,79]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,78] block[33,78]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations[0]: Declaration[34,51] name="margin" name[34,40] value[41,51]
        value[0]: Number[41,42] value=0 integer value[41,42]
        value[1]: Whitespace[42,43] value=" "
        value[2]: Number[43,44] value=0 integer value[43,44]
        value[3]: Whitespace[44,45] value=" "
        value[4]: Number[45,46] value=0 integer value[45,46]
        value[5]: Dimension[46,51] name="px" value=-15 integer name[49,51] value[46,49]
      declarations[1]: Declaration[52,61] name="padding" name[52,59] value[60,61]
        value: Number[60,61] value=0 integer value[60,61]
      declarations[2]: Declaration[62,77] name="list-style" name[62,72] value[73,77]
        value: Ident[73,77] value="none"
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    margin: 0 0 0 -15px;
    padding: 0;
    list-style: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{margin:0 0 0-15px;padding:0;list-style:none}}
```
