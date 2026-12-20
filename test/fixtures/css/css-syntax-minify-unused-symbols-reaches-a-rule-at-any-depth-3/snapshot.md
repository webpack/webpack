## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="media" name[1,6] block[12,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,29] block[18,29]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,18] value="gone"
      declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
        value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
@media print {
  .gone {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{.gone{color:red}}
```

## prints {"mode":"copy"}: code

```
@media print{.gone{color:red}}
```
