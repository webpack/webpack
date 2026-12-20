## tokenizes: tokens

```
ident[0,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,15] colon[15,16] whitespace[16,17] dimension[17,22|17,19|19,22]integer semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[5,25]
    prelude[0]: Ident[0,4] value="root"
    prelude[1]: Whitespace[4,5] value=" "
    declarations: Declaration[7,22] name="--margin" name[7,15] value[17,22]
      value: Dimension[17,22] name="pix" value=10 integer name[19,22] value[17,19]
```

## prints {"mode":"beautify"}: code

```
root {
  --margin: 10pix;
}

```

## prints {"mode":"minify"}: code

```
root{--margin:10pix}
```

## prints {"mode":"copy"}: code

```
root { --margin: 10pix; }
```
