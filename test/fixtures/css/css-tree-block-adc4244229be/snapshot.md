## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,4] semicolon[4,5] whitespace[5,7] right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
}

```

## prints {"mode":"copy"}: code

```
a{  ;  }
```
