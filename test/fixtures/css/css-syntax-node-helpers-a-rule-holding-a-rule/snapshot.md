## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] left-curly-bracket[3,4] right-curly-bracket[4,5] right-curly-bracket[5,6] whitespace[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,5] block[3,5]
      prelude: Ident[2,3] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  b {
  }
}

```

## prints {"mode":"copy"}: code

```
a{b{}}

```
