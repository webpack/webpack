## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] dimension[11,14|11,12|12,14]integer semicolon[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,14] name="margin" name[4,10] value[11,14]
      value: Dimension[11,14] name="px" value=0 integer name[12,14] value[11,12]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0}
```

## prints {"mode":"copy"}: code

```
a { margin:0px; }
```
