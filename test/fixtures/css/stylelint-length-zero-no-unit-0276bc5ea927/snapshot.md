## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] whitespace[15,16] colon[16,17] whitespace[17,18] dimension[18,21|18,19|19,21]integer semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,21] name="line-height" name[4,15] value[18,21]
      value: Dimension[18,21] name="px" value=0 integer name[19,21] value[18,19]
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
a { line-height : 0px; }
```
