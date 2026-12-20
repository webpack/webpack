## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] dimension[20,23|20,21|21,23]integer semicolon[23,24] whitespace[24,25] ident[25,32] colon[32,33] whitespace[33,34] dimension[34,38|34,36|36,38]integer semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,23] name="padding-inline" name[4,18] value[20,23]
      value: Dimension[20,23] name="px" value=5 integer name[21,23] value[20,21]
    declarations[1]: Declaration[25,38] name="padding" name[25,32] value[34,38]
      value: Dimension[34,38] name="px" value=10 integer name[36,38] value[34,36]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-inline: 5px;
  padding: 10px;
}

```

## prints {"mode":"minify"}: code

```
a{padding-inline:5px;padding:10px}
```

## prints {"mode":"copy"}: code

```
a { padding-inline: 5px; padding: 10px; }
```
