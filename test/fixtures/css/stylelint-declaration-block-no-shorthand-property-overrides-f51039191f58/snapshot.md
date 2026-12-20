## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] dimension[13,17|13,15|15,17]integer semicolon[17,18] whitespace[18,19] ident[19,31] colon[31,32] whitespace[32,33] dimension[33,37|33,35|35,37]integer semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,17] name="padding" name[4,11] value[13,17]
      value: Dimension[13,17] name="px" value=10 integer name[15,17] value[13,15]
    declarations[1]: Declaration[19,37] name="padding-left" name[19,31] value[33,37]
      value: Dimension[33,37] name="px" value=20 integer name[35,37] value[33,35]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 10px;
  padding-left: 20px;
}

```

## prints {"mode":"minify"}: code

```
a{padding:10px 10px 10px 20px}
```

## prints {"mode":"copy"}: code

```
a { padding: 10px; padding-left: 20px; }
```
