## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] whitespace[23,24] dimension[24,29|24,27|27,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="animation-duration" name[4,22] value[24,29]
      value: Dimension[24,29] name="ms" value=330 integer name[27,29] value[24,27]
```

## prints {"mode":"beautify"}: code

```
a {
  animation-duration: 330ms;
}

```

## prints {"mode":"minify"}: code

```
a{animation-duration:.33s}
```

## prints {"mode":"copy"}: code

```
a { animation-duration: 330ms; }
```
