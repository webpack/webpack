## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,30] colon[30,31] whitespace[31,32] number[32,33]integer semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="media" name[1,6] block[13,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,36] block[17,36]
      prelude[0]: Ident[15,16] value="a"
      prelude[1]: Whitespace[16,17] value=" "
      declarations: Declaration[19,33] name="margin-left" name[19,30] value[32,33]
        value: Number[32,33] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    margin-left: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{a{margin-left:0}}
```

## prints {"mode":"copy"}: code

```
@media print { a { margin-left: 0; } }
```
