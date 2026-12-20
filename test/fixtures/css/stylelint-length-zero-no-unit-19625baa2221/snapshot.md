## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] dimension[17,20|17,18|18,20]integer semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,20] name="lIne-hEight" name[4,15] value[17,20]
      value: Dimension[17,20] name="px" value=0 integer name[18,20] value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  line-height: 0px;
}

```

## prints {"mode":"minify"}: code

```
a{line-height:0px}
```

## prints {"mode":"copy"}: code

```
a { lIne-hEight: 0px; }
```
