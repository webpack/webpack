## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] dimension[22,27|22,25|25,27]integer semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="transition-delay" name[4,20] value[22,27]
      value: Dimension[22,27] name="ms" value=300 integer name[25,27] value[22,25]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-delay: 300ms;
}

```

## prints {"mode":"minify"}: code

```
a{transition-delay:.3s}
```

## prints {"mode":"copy"}: code

```
a { transition-delay: 300ms; }
```
