## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,31] colon[31,32] ident[32,39] semicolon[39,40] ident[40,51] colon[51,52] number[52,53]integer semicolon[53,54] ident[54,61] colon[61,62] ident[62,67] semicolon[67,68] ident[68,76] colon[76,77] ident[77,85] right-curly-bracket[85,86] right-curly-bracket[86,87] end=87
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
@media (width>=600px) {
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
@media (width>=600px){.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{cursor:pointer;line-height:0;display:block;position:relative}}
```
