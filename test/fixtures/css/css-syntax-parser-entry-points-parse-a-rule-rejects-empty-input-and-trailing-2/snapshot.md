## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] right-curly-bracket[2,3] whitespace[3,4] ident[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules[0]: QualifiedRule[0,3] block[1,3]
    prelude: Ident[0,1] value="a"
  rules[1]: QualifiedRule[4,7] block[5,7]
    prelude: Ident[4,5] value="b"
```

## parses {"entry":"parseARule"}: tree

```
undefined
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
a{} b{}
```
