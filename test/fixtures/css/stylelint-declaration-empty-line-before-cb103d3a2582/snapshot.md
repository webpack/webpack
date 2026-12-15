## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,8] colon[8,9] whitespace[9,10] dimension[10,14|10,12|12,14]integer semicolon[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,14] name="top" name[5,8] value[10,14]
      value: Dimension[10,14] name="px" value=15 integer name[12,14] value[10,12]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 15px;
}

```

## prints {"mode":"minify"}: code

```
a{top:15px}
```

## prints {"mode":"copy"}: code

```
a {
 top: 15px;
}
```
