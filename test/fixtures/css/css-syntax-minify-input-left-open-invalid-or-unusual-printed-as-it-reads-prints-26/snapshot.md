## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,21] colon[21,22] semicolon[22,23] ident[23,33] colon[33,34] dimension[34,37|34,35|35,37]integer right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="media" name[1,6] block[12,39]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,38] block[14,38]
      prelude: Ident[13,14] value="a"
      declarations[0]: Declaration[15,22] name="margin" name[15,21]
      declarations[1]: Declaration[23,37] name="margin-top" name[23,33] value[34,37]
        value: Dimension[34,37] name="px" value=2 integer name[35,37] value[34,35]
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    margin: ;
    margin-top: 2px;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{a{margin-top:2px}}
```

## prints {"environment":{"browsers":["samsung 4"]},"transforms":{"removeDeadRules":false,"shortenColors":false,"reduceFunctions":false,"customMedia":true,"customSelectors":true},"mode":"minify"}: code

```
@media print{a{margin:;margin-top:2px}}
```

## prints {"mode":"copy"}: code

```
@media print{a{margin:;margin-top:2px}}
```
