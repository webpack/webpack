## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,36] colon[36,37] ident[37,41] whitespace[41,42] number[42,43]integer delim[43,44] number[44,45]integer semicolon[45,46] ident[46,63] colon[63,64] number[64,65]integer right-curly-bracket[65,66] right-curly-bracket[66,67] end=67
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
      declarations[0]: Declaration[25,45] name="grid-column" name[25,36] value[37,45]
        value[0]: Ident[37,41] value="span"
        value[1]: Whitespace[41,42] value=" "
        value[2]: Number[42,43] value=2 integer value[42,43]
        value[3]: Delim[43,44] value="/"
        value[4]: Number[44,45] value=3 integer value[44,45]
      declarations[1]: Declaration[46,65] name="grid-column-start" name[46,63] value[64,65]
        value: Number[64,65] value=1 integer value[64,65]
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    grid-column: span 2/3;
    grid-column-start: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){grid-column:1/3}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){grid-column:1/3}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){grid-column:span 2/3;grid-column-start:1}}
```
