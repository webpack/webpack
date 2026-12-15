## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] delim[29,30] ident[30,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] ident[41,45] right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="media" name[1,6] block[12,47]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,29] block[18,29]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,18] value="gone"
      declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
        value: Ident[25,28] value="red"
    rules[1]: QualifiedRule[29,46] block[34,46]
      prelude[0]: Delim[29,30] value="."
      prelude[1]: Ident[30,34] value="kept"
      declarations: Declaration[35,45] name="color" name[35,40] value[41,45]
        value: Ident[41,45] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media print {
  .gone {
    color: red;
  }
  .kept {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{.gone{color:red}.kept{color:blue}}
```

## prints {"mode":"minify","unusedSymbols":["gone"]}: code

```
@media print{.kept{color:blue}}
```

## prints {"mode":"copy"}: code

```
@media print{.gone{color:red}.kept{color:blue}}
```
