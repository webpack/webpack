## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,34] colon[34,35] number[35,36]integer delim[36,37] number[37,38]integer semicolon[38,39] ident[39,44] colon[44,45] ident[45,48] semicolon[48,49] ident[49,63] colon[63,64] number[64,65]integer right-curly-bracket[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: AtRule[0,67] name="media" name[1,6] block[21,67]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,66] block[24,66]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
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
@media (width>=600px) {
  .a {
    grid-area: 1/1;
    color: red;
    grid-row-start: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{color:red;grid-area:2/1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{color:red;grid-area:2/1}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{grid-area:1/1;color:red;grid-row-start:2}}
```
