## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] whitespace[23,24] dimension[24,28|24,27|27,28]number semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="animation-duration" name[4,22] value[24,28]
      value: Dimension[24,28] name="s" value=2.8 name[27,28] value[24,27]
```

## prints {"mode":"beautify"}: code

```
a {
  animation-duration: 2.8s;
}

```

## prints {"mode":"minify"}: code

```
a{animation-duration:2.8s}
```

## prints {"mode":"copy"}: code

```
a { animation-duration: 2.8s; }
```
