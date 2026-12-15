## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,22] semicolon[22,23] ident[23,36] colon[36,37] ident[37,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="align-items" name[2,13] value[14,22]
      value: Ident[14,22] value="baseline"
    declarations[1]: Declaration[23,45] name="justify-items" name[23,36] value[37,45]
      value: Ident[37,45] value="baseline"
```

## prints {"mode":"beautify"}: code

```
a {
  align-items: baseline;
  justify-items: baseline;
}

```

## prints {"mode":"minify"}: code

```
a{place-items:baseline}
```

## prints {"mode":"copy"}: code

```
a{align-items:baseline;justify-items:baseline}
```
