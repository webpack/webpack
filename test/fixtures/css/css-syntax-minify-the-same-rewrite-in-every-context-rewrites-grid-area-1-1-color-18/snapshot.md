## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,34] colon[34,35] number[35,36]integer delim[36,37] number[37,38]integer semicolon[38,39] ident[39,44] colon[44,45] ident[45,48] semicolon[48,49] ident[49,63] colon[63,64] number[64,65]integer right-curly-bracket[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[2,67]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,66] name="media" name[4,9] block[24,66]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations[0]: Declaration[25,38] name="grid-area" name[25,34] value[35,38]
        value[0]: Number[35,36] value=1 integer value[35,36]
        value[1]: Delim[36,37] value="/"
        value[2]: Number[37,38] value=1 integer value[37,38]
      declarations[1]: Declaration[39,48] name="color" name[39,44] value[45,48]
        value: Ident[45,48] value="red"
      declarations[2]: Declaration[49,65] name="grid-row-start" name[49,63] value[64,65]
        value: Number[64,65] value=2 integer value[64,65]
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    grid-area: 1/1;
    color: red;
    grid-row-start: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){color:red;grid-area:2/1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){color:red;grid-area:2/1}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){grid-area:1/1;color:red;grid-row-start:2}}
```
