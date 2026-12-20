## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,6] block[4,6]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="ab"
    prelude[2]: Whitespace[3,4] value=" "
```

## prints {"mode":"beautify"}: code

```
.ab {
}

```

## prints {"mode":"copy"}: code

```
.ab {}
```
