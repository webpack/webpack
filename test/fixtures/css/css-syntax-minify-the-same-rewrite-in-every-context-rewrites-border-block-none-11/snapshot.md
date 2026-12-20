## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,37] colon[37,38] ident[38,42] right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,43] name="media" name[4,9] block[24,43]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations: Declaration[25,42] name="border-block" name[25,37] value[38,42]
        value: Ident[38,42] value="none"
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    border-block: none;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){border-block:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){border-block:none}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){border-block:none}}
```
