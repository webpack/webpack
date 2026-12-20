## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,39] colon[39,40] number[40,41]integer delim[41,42] number[42,43]integer right-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="supports" name[1,9] block[24,45]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,44] block[27,44]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations: Declaration[28,43] name="grid-column" name[28,39] value[40,43]
        value[0]: Number[40,41] value=1 integer value[40,41]
        value[1]: Delim[41,42] value="/"
        value[2]: Number[42,43] value=3 integer value[42,43]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    grid-column: 1/3;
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
@supports (display:grid){.a{grid-column:1/3}}
```
