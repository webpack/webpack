## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] dimension[18,22|18,20|20,22]integer semicolon[22,23] whitespace[23,24] ident[24,38] colon[38,39] whitespace[39,40] dimension[40,43|40,41|41,43]integer semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,22] name="padding-left" name[4,16] value[18,22]
      value: Dimension[18,22] name="px" value=10 integer name[20,22] value[18,20]
    declarations[1]: Declaration[24,43] name="padding-inline" name[24,38] value[40,43]
      value: Dimension[40,43] name="px" value=5 integer name[41,43] value[40,41]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-left: 10px;
  padding-inline: 5px;
}

```

## prints {"mode":"minify"}: code

```
a{padding-left:10px;padding-inline:5px}
```

## prints {"mode":"copy"}: code

```
a { padding-left: 10px; padding-inline: 5px; }
```
