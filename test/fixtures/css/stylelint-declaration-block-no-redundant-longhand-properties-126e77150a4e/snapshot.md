## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,16] colon[16,17] whitespace[17,18] dimension[18,22|18,20|20,22]integer semicolon[22,23] whitespace[23,24] ident[24,31] colon[31,32] whitespace[32,33] dimension[33,37|33,35|35,37]integer semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[4,40]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations[0]: Declaration[6,22] name="column-gap" name[6,16] value[18,22]
      value: Dimension[18,22] name="px" value=20 integer name[20,22] value[18,20]
    declarations[1]: Declaration[24,37] name="row-gap" name[24,31] value[33,37]
      value: Dimension[33,37] name="px" value=10 integer name[35,37] value[33,35]
```

## prints {"mode":"beautify"}: code

```
div {
  column-gap: 20px;
  row-gap: 10px;
}

```

## prints {"mode":"minify"}: code

```
div{gap:10px 20px}
```

## prints {"mode":"copy"}: code

```
div { column-gap: 20px; row-gap: 10px; }
```
