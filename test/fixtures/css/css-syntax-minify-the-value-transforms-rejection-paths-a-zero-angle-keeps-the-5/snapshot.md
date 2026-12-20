## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] dimension[22,24|22,23|23,24]integer right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="transition-duration" name[2,21] value[22,24]
      value: Dimension[22,24] name="s" value=0 integer name[23,24] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-duration: 0s;
}

```

## prints {"mode":"minify"}: code

```
a{transition-duration:0s}
```

## prints {"mode":"copy"}: code

```
a{transition-duration:0s}
```
