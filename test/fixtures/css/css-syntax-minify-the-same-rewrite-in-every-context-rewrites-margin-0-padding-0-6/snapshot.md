## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,40] colon[40,41] number[41,42]integer semicolon[42,43] ident[43,50] colon[50,51] number[51,52]integer semicolon[52,53] ident[53,63] colon[63,64] ident[64,68] semicolon[68,69] ident[69,80] colon[80,81] dimension[81,86|81,84|84,86]integer right-curly-bracket[86,87] right-curly-bracket[87,88] end=88
```

## parses: tree

```
Stylesheet[0,88]
  rules: AtRule[0,88] name="container" name[1,10] block[30,88]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,87] block[33,87]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations[0]: Declaration[34,42] name="margin" name[34,40] value[41,42]
        value: Number[41,42] value=0 integer value[41,42]
      declarations[1]: Declaration[43,52] name="padding" name[43,50] value[51,52]
        value: Number[51,52] value=0 integer value[51,52]
      declarations[2]: Declaration[53,68] name="list-style" name[53,63] value[64,68]
        value: Ident[64,68] value="none"
      declarations[3]: Declaration[69,86] name="margin-left" name[69,80] value[81,86]
        value: Dimension[81,86] name="px" value=-15 integer name[84,86] value[81,84]
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    margin: 0;
    padding: 0;
    list-style: none;
    margin-left: -15px;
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
@container card (width>=400px){.a{margin:0;padding:0;list-style:none;margin-left:-15px}}
```
