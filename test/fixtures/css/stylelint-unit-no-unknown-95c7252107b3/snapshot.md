## tokenizes: tokens

```
ident[0,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,15] colon[15,16] whitespace[16,17] dimension[17,21|17,19|19,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] dimension[24,29|24,26|26,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[5,32]
    prelude[0]: Ident[0,4] value="root"
    prelude[1]: Whitespace[4,5] value=" "
    declarations: Declaration[7,29] name="--margin" name[7,15] value[17,29]
      value[0]: Dimension[17,21] name="px" value=10 integer name[19,21] value[17,19]
      value[1]: Whitespace[21,22] value=" "
      value[2]: Delim[22,23] value="+"
      value[3]: Whitespace[23,24] value=" "
      value[4]: Dimension[24,29] name="pix" value=10 integer name[26,29] value[24,26]
```

## prints {"mode":"beautify"}: code

```
root {
  --margin: 10px + 10pix;
}

```

## prints {"mode":"minify"}: code

```
root{--margin:10px + 10pix}
```

## prints {"mode":"copy"}: code

```
root { --margin: 10px + 10pix; }
```
