## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] semicolon[34,35] ident[35,46] colon[46,47] number[47,48]integer semicolon[48,49] ident[49,68] colon[68,69] dimension[69,72|69,70|70,72]integer semicolon[72,73] ident[73,80] colon[80,81] ident[81,86] right-curly-bracket[86,87] right-curly-bracket[87,88] end=88
```

## parses: tree

```
Stylesheet[0,88]
  rules: QualifiedRule[0,88] block[2,88]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,87] name="media" name[4,9] block[24,87]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations[0]: Declaration[25,34] name="color" name[25,30] value[31,34]
        value: Ident[31,34] value="red"
      declarations[1]: Declaration[35,48] name="margin-left" name[35,46] value[47,48]
        value: Number[47,48] value=0 integer value[47,48]
      declarations[2]: Declaration[49,72] name="margin-inline-start" name[49,68] value[69,72]
        value: Dimension[69,72] name="px" value=8 integer name[70,72] value[69,70]
      declarations[3]: Declaration[73,86] name="display" name[73,80] value[81,86]
        value: Ident[81,86] value="block"
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    color: red;
    margin-left: 0;
    margin-inline-start: 8px;
    display: block;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){color:red;margin-left:0;margin-inline-start:8px;display:block}}
```
