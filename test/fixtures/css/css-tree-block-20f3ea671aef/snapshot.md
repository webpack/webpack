## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] semicolon[2,3] right-curly-bracket[3,4] end=4
```

## parses: tree

```
Stylesheet[0,4]
  rules: QualifiedRule[0,4] block[1,4]
    prelude: Ident[0,1] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
}

```

## prints {"mode":"copy"}: code

```
a{;}
```
