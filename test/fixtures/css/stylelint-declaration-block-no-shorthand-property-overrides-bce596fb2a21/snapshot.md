## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] dimension[20,23|20,21|21,23]integer semicolon[23,24] whitespace[24,25] ident[25,31] colon[31,32] whitespace[32,33] dimension[33,37|33,35|35,37]integer semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,23] name="padding-inline" name[4,18] value[20,23]
      value: Dimension[20,23] name="px" value=5 integer name[21,23] value[20,21]
    declarations[1]: Declaration[25,37] name="margin" name[25,31] value[33,37]
      value: Dimension[33,37] name="px" value=10 integer name[35,37] value[33,35]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-inline: 5px;
  margin: 10px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:10px;padding-inline:5px}
```

## prints {"mode":"copy"}: code

```
a { padding-inline: 5px; margin: 10px; }
```
