## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,19] colon[19,20] whitespace[20,21] dimension[21,24|21,22|22,24]integer semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="animation-delay" name[4,19] value[21,24]
      value: Dimension[21,24] name="ms" value=3 integer name[22,24] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  animation-delay: 3ms;
}

```

## prints {"mode":"minify"}: code

```
a{animation-delay:3ms}
```

## prints {"mode":"copy"}: code

```
a { animation-delay: 3ms; }
```
