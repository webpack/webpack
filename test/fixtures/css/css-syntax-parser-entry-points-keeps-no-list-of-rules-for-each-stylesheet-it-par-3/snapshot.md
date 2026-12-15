## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] right-curly-bracket[2,3] ident[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules[0]: QualifiedRule[0,3] block[1,3]
    prelude: Ident[0,1] value="a"
  rules[1]: QualifiedRule[3,6] block[4,6]
    prelude: Ident[3,4] value="b"
  rules[2]: QualifiedRule[6,9] block[7,9]
    prelude: Ident[6,7] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
}
b {
}
c {
}

```

## prints {"mode":"copy"}: code

```
a{}b{}c{}
```
