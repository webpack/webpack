## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,36] colon[36,37] ident[37,43] whitespace[43,44] ident[44,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,49] name="media" name[4,9] block[24,49]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations: Declaration[25,48] name="column-rule" name[25,36] value[37,48]
        value[0]: Ident[37,43] value="medium"
        value[1]: Whitespace[43,44] value=" "
        value[2]: Ident[44,48] value="none"
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    column-rule: medium none;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){column-rule:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){column-rule:none}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){column-rule:medium none}}
```
