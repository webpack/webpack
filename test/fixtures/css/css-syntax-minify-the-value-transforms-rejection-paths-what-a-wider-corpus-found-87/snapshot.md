## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] dimension[18,28|18,27|27,28]number right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="animation-delay" name[2,17] value[18,28]
      value: Dimension[18,28] name="s" value=0.41666667 name[27,28] value[18,27]
```

## prints {"mode":"beautify"}: code

```
a {
  animation-delay: 0.41666667s;
}

```

## prints {"mode":"minify"}: code

```
a{animation-delay:.41666667s}
```

## prints {"mode":"copy"}: code

```
a{animation-delay:.41666667s}
```
