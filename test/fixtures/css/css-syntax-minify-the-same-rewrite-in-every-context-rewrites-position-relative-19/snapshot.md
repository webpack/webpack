## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,31] colon[31,32] ident[32,39] semicolon[39,40] ident[40,51] colon[51,52] number[52,53]integer semicolon[53,54] ident[54,61] colon[61,62] ident[62,67] semicolon[67,68] ident[68,76] colon[76,77] ident[77,85] right-curly-bracket[85,86] right-curly-bracket[86,87] end=87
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
      declarations[0]: Declaration[25,39] name="cursor" name[25,31] value[32,39]
        value: Ident[32,39] value="pointer"
      declarations[1]: Declaration[40,53] name="line-height" name[40,51] value[52,53]
        value: Number[52,53] value=0 integer value[52,53]
      declarations[2]: Declaration[54,67] name="display" name[54,61] value[62,67]
        value: Ident[62,67] value="block"
      declarations[3]: Declaration[68,85] name="position" name[68,76] value[77,85]
        value: Ident[77,85] value="relative"
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    cursor: pointer;
    line-height: 0;
    display: block;
    position: relative;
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
.p{@media (width>=600px){cursor:pointer;line-height:0;display:block;position:relative}}
```
