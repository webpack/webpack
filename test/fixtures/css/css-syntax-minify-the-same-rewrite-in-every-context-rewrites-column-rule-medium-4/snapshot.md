## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,39] colon[39,40] ident[40,46] whitespace[46,47] ident[47,51] right-curly-bracket[51,52] right-curly-bracket[52,53] end=53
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
      declarations: Declaration[28,51] name="column-rule" name[28,39] value[40,51]
        value[0]: Ident[40,46] value="medium"
        value[1]: Whitespace[46,47] value=" "
        value[2]: Ident[47,51] value="none"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    column-rule: medium none;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{column-rule:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{column-rule:none}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{column-rule:medium none}}
```
