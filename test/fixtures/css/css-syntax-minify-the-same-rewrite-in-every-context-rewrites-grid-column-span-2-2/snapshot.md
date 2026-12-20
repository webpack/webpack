## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,36] colon[36,37] ident[37,41] whitespace[41,42] number[42,43]integer delim[43,44] number[44,45]integer semicolon[45,46] ident[46,63] colon[63,64] number[64,65]integer right-curly-bracket[65,66] right-curly-bracket[66,67] end=67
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
@media (width>=600px) {
  .a {
    grid-column: span 2/3;
    grid-column-start: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{grid-column:1/3}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{grid-column:1/3}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{grid-column:span 2/3;grid-column-start:1}}
```
