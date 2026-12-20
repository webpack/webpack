## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,37] colon[37,38] number[38,39]integer delim[39,40] number[40,41]integer semicolon[41,42] ident[42,47] colon[47,48] ident[48,51] semicolon[51,52] ident[52,66] colon[66,67] number[67,68]integer right-curly-bracket[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: AtRule[0,70] name="supports" name[1,9] block[24,70]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,69] block[27,69]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations[0]: Declaration[28,41] name="grid-area" name[28,37] value[38,41]
        value[0]: Number[38,39] value=1 integer value[38,39]
        value[1]: Delim[39,40] value="/"
        value[2]: Number[40,41] value=1 integer value[40,41]
      declarations[1]: Declaration[42,51] name="color" name[42,47] value[48,51]
        value: Ident[48,51] value="red"
      declarations[2]: Declaration[52,68] name="grid-row-start" name[52,66] value[67,68]
        value: Number[67,68] value=2 integer value[67,68]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    grid-area: 1/1;
    color: red;
    grid-row-start: 2;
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
@supports (display:grid){.a{grid-area:1/1;color:red;grid-row-start:2}}
```
