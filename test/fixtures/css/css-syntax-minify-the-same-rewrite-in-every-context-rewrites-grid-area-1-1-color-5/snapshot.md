## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] semicolon[37,38] ident[38,47] colon[47,48] number[48,49]integer delim[49,50] number[50,51]integer right-curly-bracket[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="supports" name[1,9] block[24,53]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,52] block[27,52]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations[0]: Declaration[28,37] name="color" name[28,33] value[34,37]
        value: Ident[34,37] value="red"
      declarations[1]: Declaration[38,51] name="grid-area" name[38,47] value[48,51]
        value[0]: Number[48,49] value=2 integer value[48,49]
        value[1]: Delim[49,50] value="/"
        value[2]: Number[50,51] value=1 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    color: red;
    grid-area: 2/1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{color:red;grid-area:2/1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{color:red;grid-area:2/1}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{color:red;grid-area:2/1}}
```
