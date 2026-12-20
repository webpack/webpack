## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,39] colon[39,40] ident[40,44] whitespace[44,45] number[45,46]integer delim[46,47] number[47,48]integer semicolon[48,49] ident[49,66] colon[66,67] number[67,68]integer right-curly-bracket[68,69] right-curly-bracket[69,70] end=70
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
      declarations[0]: Declaration[28,48] name="grid-column" name[28,39] value[40,48]
        value[0]: Ident[40,44] value="span"
        value[1]: Whitespace[44,45] value=" "
        value[2]: Number[45,46] value=2 integer value[45,46]
        value[3]: Delim[46,47] value="/"
        value[4]: Number[47,48] value=3 integer value[47,48]
      declarations[1]: Declaration[49,68] name="grid-column-start" name[49,66] value[67,68]
        value: Number[67,68] value=1 integer value[67,68]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    grid-column: span 2/3;
    grid-column-start: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{grid-column:1/3}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{grid-column:1/3}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{grid-column:span 2/3;grid-column-start:1}}
```
