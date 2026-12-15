## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-square-bracket[4,5] right-square-bracket[5,6] right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[1,7]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,6] name="p" name[2,3] value[4,6]
      value: SimpleBlock[4,6] value="["
```

## prints {"mode":"beautify"}: code

```
a {
  p: [];
}

```

## prints {"mode":"minify"}: code

```
a{p:[]}
```

## prints {"mode":"copy"}: code

```
a{p:[]}
```
