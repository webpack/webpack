## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,31] colon[31,32] number[32,33]integer semicolon[33,34] ident[34,41] colon[41,42] number[42,43]integer semicolon[43,44] ident[44,54] colon[54,55] ident[55,59] semicolon[59,60] ident[60,71] colon[71,72] dimension[72,77|72,75|75,77]integer right-curly-bracket[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: QualifiedRule[0,79] block[2,79]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,78] name="media" name[4,9] block[24,78]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations[0]: Declaration[25,33] name="margin" name[25,31] value[32,33]
        value: Number[32,33] value=0 integer value[32,33]
      declarations[1]: Declaration[34,43] name="padding" name[34,41] value[42,43]
        value: Number[42,43] value=0 integer value[42,43]
      declarations[2]: Declaration[44,59] name="list-style" name[44,54] value[55,59]
        value: Ident[55,59] value="none"
      declarations[3]: Declaration[60,77] name="margin-left" name[60,71] value[72,77]
        value: Dimension[72,77] name="px" value=-15 integer name[75,77] value[72,75]
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    margin: 0;
    padding: 0;
    list-style: none;
    margin-left: -15px;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){margin:0;padding:0;list-style:none;margin-left:-15px}}
```
