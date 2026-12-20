## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] whitespace[24,25] ident[25,28] whitespace[28,29] left-parenthesis[29,30] ident[30,33] colon[33,34] dimension[34,37|34,35|35,37]integer right-parenthesis[37,38] left-curly-bracket[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,50] right-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: AtRule[0,52] name="supports" name[1,9] block[38,52]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    prelude[2]: Whitespace[24,25] value=" "
    prelude[3]: Ident[25,28] value="AND"
    prelude[4]: Whitespace[28,29] value=" "
    prelude[5]: SimpleBlock[29,38] value="("
      value[0]: Ident[30,33] value="gap"
      value[1]: Colon[33,34] value=":"
      value[2]: Dimension[34,37] name="px" value=1 integer name[35,37] value[34,35]
    rules: QualifiedRule[39,51] block[40,51]
      prelude: Ident[39,40] value="a"
      declarations: Declaration[41,50] name="color" name[41,46] value[47,50]
        value: Ident[47,50] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) and (gap: 1px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid) and (gap:1px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid) AND (gap:1px){a{color:red}}
```
