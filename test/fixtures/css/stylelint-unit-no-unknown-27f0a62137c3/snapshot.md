## tokenizes: tokens

```
ident[0,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,15] colon[15,16] whitespace[16,17] dimension[17,21|17,19|19,21]integer semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[7,24]
    prelude[0]: Ident[0,6] value="a10pix"
    prelude[1]: Whitespace[6,7] value=" "
    declarations: Declaration[9,21] name="margin" name[9,15] value[17,21]
      value: Dimension[17,21] name="px" value=10 integer name[19,21] value[17,19]
```

## prints {"mode":"beautify"}: code

```
a10pix {
  margin: 10px;
}

```

## prints {"mode":"minify"}: code

```
a10pix{margin:10px}
```

## prints {"mode":"copy"}: code

```
a10pix { margin: 10px; }
```
