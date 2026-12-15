## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,36] colon[36,37] ident[37,45] semicolon[45,46] ident[46,53] colon[53,54] ident[54,59] semicolon[59,60] ident[60,66] colon[66,67] ident[67,74] semicolon[74,75] ident[75,86] colon[86,87] number[87,88]integer right-curly-bracket[88,89] right-curly-bracket[89,90] end=90
```

## parses: tree

```
Stylesheet[0,90]
  rules: AtRule[0,90] name="supports" name[1,9] block[24,90]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,89] block[27,89]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations[0]: Declaration[28,45] name="position" name[28,36] value[37,45]
        value: Ident[37,45] value="relative"
      declarations[1]: Declaration[46,59] name="display" name[46,53] value[54,59]
        value: Ident[54,59] value="block"
      declarations[2]: Declaration[60,74] name="cursor" name[60,66] value[67,74]
        value: Ident[67,74] value="pointer"
      declarations[3]: Declaration[75,88] name="line-height" name[75,86] value[87,88]
        value: Number[87,88] value=0 integer value[87,88]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    position: relative;
    display: block;
    cursor: pointer;
    line-height: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{position:relative;display:block;cursor:pointer;line-height:0}}
```
