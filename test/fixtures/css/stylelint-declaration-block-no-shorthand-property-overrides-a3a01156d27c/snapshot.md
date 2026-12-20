## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] dimension[18,22|18,20|20,22]integer semicolon[22,23] whitespace[23,24] ident[24,31] colon[31,32] whitespace[32,33] dimension[33,37|33,35|35,37]integer semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,22] name="PADDING-LEFT" name[4,16] value[18,22]
      value: Dimension[18,22] name="PX" value=10 integer name[20,22] value[18,20]
    declarations[1]: Declaration[24,37] name="PADDING" name[24,31] value[33,37]
      value: Dimension[33,37] name="PX" value=20 integer name[35,37] value[33,35]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-left: 10px;
  padding: 20px;
}

```

## prints {"mode":"minify"}: code

```
a{padding-left:10px;padding:20px}
```

## prints {"mode":"copy"}: code

```
a { PADDING-LEFT: 10PX; PADDING: 20PX; }
```
