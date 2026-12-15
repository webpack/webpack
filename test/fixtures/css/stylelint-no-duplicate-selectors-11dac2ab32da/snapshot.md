## tokenizes: tokens

```
delim[0,1] ident[1,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[12,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,12] value="u-m+"
```

## prints {"mode":"beautify"}: code

```
.u-m\00002b   {
}

```

## prints {"mode":"copy"}: code

```
.u-m\00002b {}
```
