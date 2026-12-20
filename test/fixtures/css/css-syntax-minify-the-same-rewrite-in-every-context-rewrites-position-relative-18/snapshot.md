## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,33] colon[33,34] ident[34,42] semicolon[42,43] ident[43,50] colon[50,51] ident[51,56] semicolon[56,57] ident[57,63] colon[63,64] ident[64,71] semicolon[71,72] ident[72,83] colon[83,84] number[84,85]integer right-curly-bracket[85,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: QualifiedRule[0,87] block[2,87]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,86] name="media" name[4,9] block[24,86]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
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
.p {
  @media (width>=600px) {
    position: relative;
    display: block;
    cursor: pointer;
    line-height: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){position:relative;display:block;cursor:pointer;line-height:0}}
```
