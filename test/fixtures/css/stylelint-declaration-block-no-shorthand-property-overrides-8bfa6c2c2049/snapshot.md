## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] dimension[13,17|13,15|15,17]integer semicolon[17,18] whitespace[18,19] ident[19,33] colon[33,34] whitespace[34,35] dimension[35,38|35,36|36,38]integer semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,17] name="padding" name[4,11] value[13,17]
      value: Dimension[13,17] name="px" value=10 integer name[15,17] value[13,15]
    declarations[1]: Declaration[19,38] name="padding-inline" name[19,33] value[35,38]
      value: Dimension[35,38] name="px" value=5 integer name[36,38] value[35,36]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 10px;
  padding-inline: 5px;
}

```

## prints {"mode":"minify"}: code

```
a{padding:10px;padding-inline:5px}
```

## prints {"mode":"copy"}: code

```
a { padding: 10px; padding-inline: 5px; }
```
