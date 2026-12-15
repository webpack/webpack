## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,24] whitespace[24,25] dimension[25,27|25,26|26,27]integer whitespace[27,28] ident[28,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="animation" name[4,13] value[15,34]
      value[0]: Ident[15,24] value="spin-blue"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Dimension[25,27] name="s" value=2 integer name[26,27] value[25,26]
      value[3]: Whitespace[27,28] value=" "
      value[4]: Ident[28,34] value="linear"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: spin-blue 2s linear;
}

```

## prints {"mode":"minify"}: code

```
a{animation:spin-blue 2s linear}
```

## prints {"mode":"copy"}: code

```
a { animation: spin-blue 2s linear; }
```
