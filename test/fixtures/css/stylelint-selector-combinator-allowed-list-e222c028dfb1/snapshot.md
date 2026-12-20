## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,6] block[4,6]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value="\n"
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Whitespace[3,4] value=" "
```

## prints {"mode":"beautify"}: code

```
a b {
}

```

## prints {"mode":"copy"}: code

```
a
b {}
```
