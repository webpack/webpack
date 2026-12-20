## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,34] colon[34,35] ident[35,42] semicolon[42,43] ident[43,54] colon[54,55] number[55,56]integer semicolon[56,57] ident[57,64] colon[64,65] ident[65,70] semicolon[70,71] ident[71,79] colon[79,80] ident[80,88] right-curly-bracket[88,89] right-curly-bracket[89,90] end=90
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
      declarations[0]: Declaration[28,42] name="cursor" name[28,34] value[35,42]
        value: Ident[35,42] value="pointer"
      declarations[1]: Declaration[43,56] name="line-height" name[43,54] value[55,56]
        value: Number[55,56] value=0 integer value[55,56]
      declarations[2]: Declaration[57,70] name="display" name[57,64] value[65,70]
        value: Ident[65,70] value="block"
      declarations[3]: Declaration[71,88] name="position" name[71,79] value[80,88]
        value: Ident[80,88] value="relative"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    cursor: pointer;
    line-height: 0;
    display: block;
    position: relative;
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
@supports (display:grid){.a{cursor:pointer;line-height:0;display:block;position:relative}}
```
