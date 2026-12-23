## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,34] colon[34,35] number[35,36]integer whitespace[36,37] number[37,38]integer whitespace[38,39] number[39,40]integer dimension[40,45|40,43|43,45]integer semicolon[45,46] ident[46,53] colon[53,54] number[54,55]integer semicolon[55,56] ident[56,66] colon[66,67] ident[67,71] right-curly-bracket[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: AtRule[0,73] name="supports" name[1,9] block[24,73]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,72] block[27,72]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations[0]: Declaration[28,45] name="margin" name[28,34] value[35,45]
        value[0]: Number[35,36] value=0 integer value[35,36]
        value[1]: Whitespace[36,37] value=" "
        value[2]: Number[37,38] value=0 integer value[37,38]
        value[3]: Whitespace[38,39] value=" "
        value[4]: Number[39,40] value=0 integer value[39,40]
        value[5]: Dimension[40,45] name="px" value=-15 integer name[43,45] value[40,43]
      declarations[1]: Declaration[46,55] name="padding" name[46,53] value[54,55]
        value: Number[54,55] value=0 integer value[54,55]
      declarations[2]: Declaration[56,71] name="list-style" name[56,66] value[67,71]
        value: Ident[67,71] value="none"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    margin: 0 0 0 -15px;
    padding: 0;
    list-style: none;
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
@supports (display:grid){.a{margin:0 0 0-15px;padding:0;list-style:none}}
```
