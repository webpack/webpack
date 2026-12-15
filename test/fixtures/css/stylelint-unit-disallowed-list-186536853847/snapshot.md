## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,31] colon[31,32] whitespace[32,33] dimension[33,38|33,35|35,38]integer whitespace[38,39] right-curly-bracket[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="MEDIA" name[1,6] block[13,42]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,40] block[20,40]
      prelude[0]: Ident[15,19] value="body"
      prelude[1]: Whitespace[19,20] value=" "
      declarations: Declaration[22,39] name="font-size" name[22,31] value[33,38]
        value: Dimension[33,38] name="dpi" value=60 integer name[35,38] value[33,35]
```

## prints {"mode":"beautify"}: code

```
@media print {
  body {
    font-size: 60dpi;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{body{font-size:60dpi}}
```

## prints {"mode":"copy"}: code

```
@MEDIA print { body { font-size: 60dpi } }
```
