## tokenizes: tokens

```
cdo[0,4] ident[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] cdc[7,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[4,7] block[5,7]
    prelude: Ident[4,5] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
}

```

## prints {"mode":"copy"}: code

```
<!--a{}-->
```
