## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,31] colon[31,32] whitespace[32,33] dimension[33,37|33,35|35,37]integer whitespace[37,38] right-curly-bracket[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="media" name[1,6] block[13,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,39] block[20,39]
      prelude[0]: Ident[15,19] value="body"
      prelude[1]: Whitespace[19,20] value=" "
      declarations: Declaration[22,38] name="font-size" name[22,31] value[33,37]
        value: Dimension[33,37] name="pt" value=40 integer name[35,37] value[33,35]
```

## prints {"mode":"beautify"}: code

```
@media print {
  body {
    font-size: 40pt;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{body{font-size:40pt}}
```

## prints {"mode":"copy"}: code

```
@media print { body { font-size: 40pt } }
```
