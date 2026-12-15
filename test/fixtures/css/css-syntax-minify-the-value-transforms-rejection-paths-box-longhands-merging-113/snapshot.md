## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,13] semicolon[13,14] ident[14,24] colon[24,25] dimension[25,29|25,27|27,29]integer right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="margin" name[2,8] value[9,13]
      value: Ident[9,13] value="auto"
    declarations[1]: Declaration[14,29] name="margin-top" name[14,24] value[25,29]
      value: Dimension[25,29] name="px" value=25 integer name[27,29] value[25,27]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: auto;
  margin-top: 25px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:auto;margin-top:25px}
```

## prints {"mode":"copy"}: code

```
a{margin:auto;margin-top:25px}
```
