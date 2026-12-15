## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,36] colon[36,37] number[37,38]integer delim[38,39] number[39,40]integer right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,41] name="media" name[4,9] block[24,41]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations: Declaration[25,40] name="grid-column" name[25,36] value[37,40]
        value[0]: Number[37,38] value=1 integer value[37,38]
        value[1]: Delim[38,39] value="/"
        value[2]: Number[39,40] value=3 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    grid-column: 1/3;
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
.p{@media (width>=600px){grid-column:1/3}}
```
