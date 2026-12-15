## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,24] colon[24,25] whitespace[25,26] ident[26,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="media" name[1,6] block[13,35]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,33] block[17,33]
      prelude[0]: Ident[15,16] value="a"
      prelude[1]: Whitespace[16,17] value=" "
      declarations: Declaration[19,30] name="color" name[19,24] value[26,30]
        value: Ident[26,30] value="pink"
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    color: pink;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{a{color:pink}}
```

## prints {"mode":"copy"}: code

```
@media print { a { color: pink; } }
```
