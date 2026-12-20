## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,19] colon[19,20] whitespace[20,21] dimension[21,23|21,22|22,23]integer semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="animation-delay" name[4,19] value[21,23]
      value: Dimension[21,23] name="s" value=3 integer name[22,23] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  animation-delay: 3s;
}

```

## prints {"mode":"minify"}: code

```
a{animation-delay:3s}
```

## prints {"mode":"copy"}: code

```
a { animation-delay: 3s; }
```
