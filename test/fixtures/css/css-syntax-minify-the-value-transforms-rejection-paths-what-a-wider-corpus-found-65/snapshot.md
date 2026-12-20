## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] dimension[17,29|17,27|27,29]number right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="outline-offset" name[2,16] value[17,29]
      value: Dimension[17,29] name="em" value=-0.10526316 name[27,29] value[17,27]
```

## prints {"mode":"beautify"}: code

```
a {
  outline-offset: -0.10526316em;
}

```

## prints {"mode":"minify"}: code

```
a{outline-offset:-.10526316em}
```

## prints {"mode":"copy"}: code

```
a{outline-offset:-.10526316em}
```
