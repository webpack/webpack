## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] dimension[13,16|13,14|14,16]integer semicolon[16,17] whitespace[17,18] ident[18,29] colon[29,30] whitespace[30,31] dimension[31,34|31,32|32,34]integer semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,16] name="padding" name[4,11] value[13,16]
      value: Dimension[13,16] name="px" value=5 integer name[14,16] value[13,14]
    declarations[1]: Declaration[18,34] name="padding-top" name[18,29] value[31,34]
      value: Dimension[31,34] name="px" value=5 integer name[32,34] value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 5px;
  padding-top: 5px;
}

```

## prints {"mode":"minify"}: code

```
a{padding:5px}
```

## prints {"mode":"copy"}: code

```
a { padding: 5px; padding-top: 5px; }
```
