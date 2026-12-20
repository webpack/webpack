## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,53] colon[53,54] ident[54,58] right-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: AtRule[0,60] name="container" name[1,10] block[30,60]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,59] block[33,59]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations: Declaration[34,58] name="border-inline-start" name[34,53] value[54,58]
        value: Ident[54,58] value="none"
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    border-inline-start: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{border-inline-start:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{border-inline-start:none}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{border-inline-start:none}}
```
