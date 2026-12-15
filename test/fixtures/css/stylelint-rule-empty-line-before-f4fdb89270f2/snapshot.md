## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value="\n"
  rules[1]: QualifiedRule[5,9] block[7,9]
    prelude[0]: Ident[5,6] value="a"
    prelude[1]: Whitespace[6,7] value="\n"
```

## prints {"mode":"beautify"}: code

```
b {
}
a {
}

```

## prints {"mode":"copy"}: code

```
b
{}
a
{}
```
