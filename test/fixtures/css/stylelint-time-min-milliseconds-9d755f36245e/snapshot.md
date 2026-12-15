## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,19] colon[19,20] whitespace[20,21] dimension[21,26|21,24|24,26]integer semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="animation-delay" name[4,19] value[21,26]
      value: Dimension[21,26] name="ms" value=-20 integer name[24,26] value[21,24]
```

## prints {"mode":"beautify"}: code

```
a {
  animation-delay: -20ms;
}

```

## prints {"mode":"minify"}: code

```
a{animation-delay:-20ms}
```

## prints {"mode":"copy"}: code

```
a { animation-delay: -20ms; }
```
