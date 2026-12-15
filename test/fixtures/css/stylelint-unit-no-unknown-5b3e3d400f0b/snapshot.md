## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,21] colon[21,22] whitespace[22,23] dimension[23,27|23,25|25,27]integer semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[13,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,12] value="hover10pix"
    prelude[3]: Whitespace[12,13] value=" "
    declarations: Declaration[15,27] name="margin" name[15,21] value[23,27]
      value: Dimension[23,27] name="px" value=10 integer name[25,27] value[23,25]
```

## prints {"mode":"beautify"}: code

```
a:hover10pix {
  margin: 10px;
}

```

## prints {"mode":"minify"}: code

```
a:hover10pix{margin:10px}
```

## prints {"mode":"copy"}: code

```
a:hover10pix { margin: 10px; }
```
