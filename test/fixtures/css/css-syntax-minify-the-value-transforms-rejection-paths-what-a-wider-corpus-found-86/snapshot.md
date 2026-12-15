## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] dimension[18,31|18,29|29,31]number right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="animation-delay" name[2,17] value[18,31]
      value: Dimension[18,31] name="ms" value=416.6666667 name[29,31] value[18,29]
```

## prints {"mode":"beautify"}: code

```
a {
  animation-delay: 416.6666667ms;
}

```

## prints {"mode":"minify"}: code

```
a{animation-delay:.41666667s}
```

## prints {"mode":"copy"}: code

```
a{animation-delay:416.6666667ms}
```
