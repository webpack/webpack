## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] dimension[20,23|20,21|21,23]integer semicolon[23,24] whitespace[24,25] ident[25,38] colon[38,39] whitespace[39,40] dimension[40,44|40,42|42,44]integer semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,23] name="padding-inline" name[4,18] value[20,23]
      value: Dimension[20,23] name="px" value=5 integer name[21,23] value[20,21]
    declarations[1]: Declaration[25,44] name="padding-block" name[25,38] value[40,44]
      value: Dimension[40,44] name="px" value=10 integer name[42,44] value[40,42]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-inline: 5px;
  padding-block: 10px;
}

```

## prints {"mode":"minify"}: code

```
a{padding-inline:5px;padding-block:10px}
```

## prints {"mode":"copy"}: code

```
a { padding-inline: 5px; padding-block: 10px; }
```
