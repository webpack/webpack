## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,24|21,23|23,24]number whitespace[24,25] dimension[25,28|25,27|27,28]number semicolon[28,29] ident[29,48] colon[48,49] dimension[49,51|49,50|50,51]integer right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[1,52]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,28] name="transition" name[2,12] value[13,28]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,24] name="s" value=0.2 name[23,24] value[21,23]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Dimension[25,28] name="s" value=0.1 name[27,28] value[25,27]
    declarations[1]: Declaration[29,51] name="transition-duration" name[29,48] value[49,51]
      value: Dimension[49,51] name="s" value=0 integer name[50,51] value[49,50]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity 0.2s 0.1s;
  transition-duration: 0s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity 0s.1s}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity .2s .1s;transition-duration:0s}
```
