## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] whitespace[6,7] ident[7,8] whitespace[8,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules[0]: QualifiedRule[0,6] block[4,6]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Whitespace[3,4] value=" "
  rules[1]: QualifiedRule[7,13] block[11,13]
    prelude[0]: Ident[7,8] value="a"
    prelude[1]: Whitespace[8,9] value=" "
    prelude[2]: Ident[9,10] value="b"
    prelude[3]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
a b {
}
a b {
}

```

## prints {"mode":"copy"}: code

```
a b {}
a b {}
```
