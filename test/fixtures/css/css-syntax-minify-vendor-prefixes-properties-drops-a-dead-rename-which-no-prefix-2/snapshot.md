## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] ident[17,22] semicolon[22,23] ident[23,34] colon[34,35] ident[35,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="-ms-flex-align" name[2,16] value[17,22]
      value: Ident[17,22] value="start"
    declarations[1]: Declaration[23,45] name="align-items" name[23,34] value[35,45]
      value: Ident[35,45] value="flex-start"
```

## prints {"mode":"beautify"}: code

```
a {
  -ms-flex-align: start;
  align-items: flex-start;
}

```

## prints {"mode":"minify"}: code

```
a{-ms-flex-align:start;align-items:flex-start}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a{align-items:flex-start}
```

## prints {"mode":"copy"}: code

```
a{-ms-flex-align:start;align-items:flex-start}
```
