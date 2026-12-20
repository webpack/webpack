## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,23] colon[23,24] percentage[24,29|24,28]number right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="shape-image-threshold" name[2,23] value[24,29]
      value: Percentage[24,29] value=12.5 value[24,28]
```

## prints {"mode":"beautify"}: code

```
a {
  shape-image-threshold: 12.5%;
}

```

## prints {"mode":"minify"}: code

```
a{shape-image-threshold:.125}
```

## prints {"mode":"copy"}: code

```
a{shape-image-threshold:12.5%}
```
