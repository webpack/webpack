## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,4] right-curly-bracket[4,5] end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[0,5] block[1,5]
    prelude: Ident[0,1] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
}

```

## prints {"mode":"copy"}: code

```
a{  }
```
