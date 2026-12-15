## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] ident[21,24] whitespace[24,25] dimension[25,28|25,27|27,28]number right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="-webkit-transition" name[2,20] value[21,28]
      value[0]: Ident[21,24] value="all"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Dimension[25,28] name="s" value=0.5 name[27,28] value[25,27]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transition: all 0.5s;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transition:.5s}
```

## prints {"mode":"copy"}: code

```
a{-webkit-transition:all .5s}
```
