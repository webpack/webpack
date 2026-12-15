## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,34] colon[34,35] number[35,36]integer semicolon[36,37] ident[37,56] colon[56,57] dimension[57,60|57,58|58,60]integer semicolon[60,61] ident[61,72] colon[72,73] dimension[73,76|73,74|74,76]integer right-curly-bracket[76,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules: AtRule[0,78] name="supports" name[1,9] block[24,78]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,77] block[27,77]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations[0]: Declaration[28,36] name="margin" name[28,34] value[35,36]
        value: Number[35,36] value=0 integer value[35,36]
      declarations[1]: Declaration[37,60] name="margin-inline-start" name[37,56] value[57,60]
        value: Dimension[57,60] name="px" value=2 integer name[58,60] value[57,58]
      declarations[2]: Declaration[61,76] name="margin-left" name[61,72] value[73,76]
        value: Dimension[73,76] name="px" value=3 integer name[74,76] value[73,74]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    margin: 0;
    margin-inline-start: 2px;
    margin-left: 3px;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```
