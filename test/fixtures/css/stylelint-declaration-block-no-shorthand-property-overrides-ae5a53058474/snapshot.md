## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] dimension[20,23|20,21|21,23]integer semicolon[23,24] whitespace[24,25] ident[25,37] colon[37,38] whitespace[38,39] dimension[39,43|39,41|41,43]integer semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,23] name="padding-inline" name[4,18] value[20,23]
      value: Dimension[20,23] name="px" value=5 integer name[21,23] value[20,21]
    declarations[1]: Declaration[25,43] name="padding-left" name[25,37] value[39,43]
      value: Dimension[39,43] name="px" value=10 integer name[41,43] value[39,41]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-inline: 5px;
  padding-left: 10px;
}

```

## prints {"mode":"minify"}: code

```
a{padding-inline:5px;padding-left:10px}
```

## prints {"mode":"copy"}: code

```
a { padding-inline: 5px; padding-left: 10px; }
```
