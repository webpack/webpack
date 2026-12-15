## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,31] colon[31,32] number[32,33]integer semicolon[33,34] ident[34,53] colon[53,54] dimension[54,57|54,55|55,57]integer semicolon[57,58] ident[58,69] colon[69,70] dimension[70,73|70,71|71,73]integer right-curly-bracket[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: QualifiedRule[0,75] block[2,75]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,74] name="media" name[4,9] block[24,74]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations[0]: Declaration[25,33] name="margin" name[25,31] value[32,33]
        value: Number[32,33] value=0 integer value[32,33]
      declarations[1]: Declaration[34,57] name="margin-inline-start" name[34,53] value[54,57]
        value: Dimension[54,57] name="px" value=2 integer name[55,57] value[54,55]
      declarations[2]: Declaration[58,73] name="margin-left" name[58,69] value[70,73]
        value: Dimension[70,73] name="px" value=3 integer name[71,73] value[70,71]
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    margin: 0;
    margin-inline-start: 2px;
    margin-left: 3px;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){margin:0;margin-inline-start:2px;margin-left:3px}}
```
