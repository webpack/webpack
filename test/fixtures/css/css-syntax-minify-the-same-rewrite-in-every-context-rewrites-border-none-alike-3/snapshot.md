## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,34] colon[34,35] ident[35,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="supports" name[1,9] block[24,41]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,40] block[27,40]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations: Declaration[28,39] name="border" name[28,34] value[35,39]
        value: Ident[35,39] value="none"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    border: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{border:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{border:none}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{border:none}}
```
