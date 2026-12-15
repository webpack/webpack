## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] ident[10,15] left-curly-bracket[15,16] ident[16,23] colon[23,24] ident[24,36] semicolon[36,37] ident[37,44] colon[44,45] ident[45,49] right-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,50] name="media" name[4,9] block[15,50]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: Ident[10,15] value="print"
      declarations[0]: Declaration[16,36] name="display" name[16,23] value[24,36]
        value: Ident[24,36] value="-webkit-flex"
      declarations[1]: Declaration[37,49] name="display" name[37,44] value[45,49]
        value: Ident[45,49] value="flex"
```

## prints {"mode":"beautify"}: code

```
.p {
  @media print {
    display: -webkit-flex;
    display: flex;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media print{display:-webkit-flex;display:flex}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
.p{@media print{display:flex}}
```

## prints {"mode":"copy"}: code

```
.p{@media print{display:-webkit-flex;display:flex}}
```
