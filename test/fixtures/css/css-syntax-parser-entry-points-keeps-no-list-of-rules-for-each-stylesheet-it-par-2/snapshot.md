## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] right-curly-bracket[2,3] ident[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules[0]: QualifiedRule[0,3] block[1,3]
    prelude: Ident[0,1] value="a"
  rules[1]: QualifiedRule[3,6] block[4,6]
    prelude: Ident[3,4] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
}
b {
}

```

## prints {"mode":"copy"}: code

```
a{}b{}
```
