## tokenizes: tokens

```
ident[0,10] delim[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Ident[0,10] value="namespaced"
    prelude[1]: Delim[10,11] value="|"
    prelude[2]: Ident[11,12] value="a"
    prelude[3]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
namespaced|a {
}

```

## prints {"mode":"copy"}: code

```
namespaced|a {}
```
