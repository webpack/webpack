## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,26] semicolon[26,27] ident[27,40] colon[40,41] ident[41,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,26] name="justify-content" name[2,17] value[18,26]
      value: Ident[18,26] value="baseline"
    declarations[1]: Declaration[27,49] name="align-content" name[27,40] value[41,49]
      value: Ident[41,49] value="baseline"
```

## prints {"mode":"beautify"}: code

```
a {
  justify-content: baseline;
  align-content: baseline;
}

```

## prints {"mode":"minify"}: code

```
a{justify-content:baseline;align-content:baseline}
```

## prints {"mode":"copy"}: code

```
a{justify-content:baseline;align-content:baseline}
```
