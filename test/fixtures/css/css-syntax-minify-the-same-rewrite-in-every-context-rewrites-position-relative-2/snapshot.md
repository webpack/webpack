## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,33] colon[33,34] ident[34,42] semicolon[42,43] ident[43,50] colon[50,51] ident[51,56] semicolon[56,57] ident[57,63] colon[63,64] ident[64,71] semicolon[71,72] ident[72,83] colon[83,84] number[84,85]integer right-curly-bracket[85,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: AtRule[0,87] name="media" name[1,6] block[21,87]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,86] block[24,86]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations[0]: Declaration[25,42] name="position" name[25,33] value[34,42]
        value: Ident[34,42] value="relative"
      declarations[1]: Declaration[43,56] name="display" name[43,50] value[51,56]
        value: Ident[51,56] value="block"
      declarations[2]: Declaration[57,71] name="cursor" name[57,63] value[64,71]
        value: Ident[64,71] value="pointer"
      declarations[3]: Declaration[72,85] name="line-height" name[72,83] value[84,85]
        value: Number[84,85] value=0 integer value[84,85]
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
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
@media (width>=600px){.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{position:relative;display:block;cursor:pointer;line-height:0}}
```
