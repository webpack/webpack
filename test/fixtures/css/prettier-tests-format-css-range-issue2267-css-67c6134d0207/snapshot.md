## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,4] block[2,4]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="x"
```

## prints {"mode":"beautify"}: code

```
.x {
}

```

## prints {"mode":"copy"}: code

```
.x{} 

```
