## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,34] colon[34,35] number[35,36]integer semicolon[36,37] ident[37,44] colon[44,45] number[45,46]integer semicolon[46,47] ident[47,57] colon[57,58] ident[58,62] semicolon[62,63] ident[63,74] colon[74,75] dimension[75,80|75,78|78,80]integer right-curly-bracket[80,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules: AtRule[0,82] name="supports" name[1,9] block[24,82]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,81] block[27,81]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations[0]: Declaration[28,36] name="margin" name[28,34] value[35,36]
        value: Number[35,36] value=0 integer value[35,36]
      declarations[1]: Declaration[37,46] name="padding" name[37,44] value[45,46]
        value: Number[45,46] value=0 integer value[45,46]
      declarations[2]: Declaration[47,62] name="list-style" name[47,57] value[58,62]
        value: Ident[58,62] value="none"
      declarations[3]: Declaration[63,80] name="margin-left" name[63,74] value[75,80]
        value: Dimension[75,80] name="px" value=-15 integer name[78,80] value[75,78]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    margin: 0;
    padding: 0;
    list-style: none;
    margin-left: -15px;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{margin:0;padding:0;list-style:none;margin-left:-15px}}
```
