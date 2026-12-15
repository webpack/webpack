## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] ident[10,15] left-curly-bracket[15,16] ident[16,27] colon[27,28] ident[28,32] right-curly-bracket[32,33] right-curly-bracket[33,34] delim[34,35] ident[35,36] left-curly-bracket[36,37] at-keyword[37,43|38,43] whitespace[43,44] ident[44,49] left-curly-bracket[49,50] ident[50,61] colon[61,62] ident[62,66] right-curly-bracket[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules[0]: QualifiedRule[0,34] block[2,34]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,33] name="media" name[4,9] block[15,33]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: Ident[10,15] value="print"
      declarations: Declaration[16,32] name="user-select" name[16,27] value[28,32]
        value: Ident[28,32] value="none"
  rules[1]: QualifiedRule[34,68] block[36,68]
    prelude[0]: Delim[34,35] value="."
    prelude[1]: Ident[35,36] value="p"
    rules: AtRule[37,67] name="media" name[38,43] block[49,67]
      prelude[0]: Whitespace[43,44] value=" "
      prelude[1]: Ident[44,49] value="print"
      declarations: Declaration[50,66] name="user-select" name[50,61] value[62,66]
        value: Ident[62,66] value="none"
```

## prints {"mode":"beautify"}: code

```
.p {
  @media print {
    user-select: none;
  }
}
.p {
  @media print {
    user-select: none;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media print{user-select:none}}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
.p{@media print{-webkit-user-select:none;user-select:none}}
```

## prints {"mode":"copy"}: code

```
.p{@media print{user-select:none}}.p{@media print{user-select:none}}
```
