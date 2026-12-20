## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,23] semicolon[23,24] ident[24,37] colon[37,38] ident[38,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="justify-content" name[2,17] value[18,23]
      value: Ident[18,23] value="right"
    declarations[1]: Declaration[24,43] name="align-content" name[24,37] value[38,43]
      value: Ident[38,43] value="right"
```

## prints {"mode":"beautify"}: code

```
a {
  justify-content: right;
  align-content: right;
}

```

## prints {"mode":"minify"}: code

```
a{justify-content:right;align-content:right}
```

## prints {"mode":"copy"}: code

```
a{justify-content:right;align-content:right}
```
