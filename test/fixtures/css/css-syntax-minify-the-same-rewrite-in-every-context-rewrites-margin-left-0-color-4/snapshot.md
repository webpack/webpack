## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,39] colon[39,40] number[40,41]integer semicolon[41,42] ident[42,47] colon[47,48] ident[48,51] semicolon[51,52] ident[52,71] colon[71,72] dimension[72,75|72,73|73,75]integer semicolon[75,76] ident[76,83] colon[83,84] ident[84,89] right-curly-bracket[89,90] right-curly-bracket[90,91] end=91
```

## parses: tree

```
Stylesheet[0,91]
  rules: AtRule[0,91] name="supports" name[1,9] block[24,91]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,90] block[27,90]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations[0]: Declaration[28,41] name="margin-left" name[28,39] value[40,41]
        value: Number[40,41] value=0 integer value[40,41]
      declarations[1]: Declaration[42,51] name="color" name[42,47] value[48,51]
        value: Ident[48,51] value="red"
      declarations[2]: Declaration[52,75] name="margin-inline-start" name[52,71] value[72,75]
        value: Dimension[72,75] name="px" value=8 integer name[73,75] value[72,73]
      declarations[3]: Declaration[76,89] name="display" name[76,83] value[84,89]
        value: Ident[84,89] value="block"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    margin-left: 0;
    color: red;
    margin-inline-start: 8px;
    display: block;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{margin-left:0;color:red;margin-inline-start:8px;display:block}}
```
