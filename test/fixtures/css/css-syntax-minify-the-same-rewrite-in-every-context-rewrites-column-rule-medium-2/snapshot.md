## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,36] colon[36,37] ident[37,43] whitespace[43,44] ident[44,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="media" name[1,6] block[21,50]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,49] block[24,49]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations: Declaration[25,48] name="column-rule" name[25,36] value[37,48]
        value[0]: Ident[37,43] value="medium"
        value[1]: Whitespace[43,44] value=" "
        value[2]: Ident[44,48] value="none"
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    column-rule: medium none;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{column-rule:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{column-rule:none}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{column-rule:medium none}}
```
