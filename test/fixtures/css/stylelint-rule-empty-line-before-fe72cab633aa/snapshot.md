## tokenizes: tokens

```
whitespace[0,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[2,6] block[4,6]
    prelude[0]: Ident[2,3] value="a"
    prelude[1]: Whitespace[3,4] value="\n"
```

## prints {"mode":"beautify"}: code

```
a {
}

```

## prints {"mode":"copy"}: code

```


a
{}
```
