## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,17|12,14|14,17]integer semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,17] name="margin" name[4,10] value[12,17]
      value: Dimension[12,17] name="PIX" value=10 integer name[14,17] value[12,14]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 10pix;
}

```

## prints {"mode":"minify"}: code

```
a{margin:10pix}
```

## prints {"mode":"copy"}: code

```
a { margin: 10PIX; }
```
