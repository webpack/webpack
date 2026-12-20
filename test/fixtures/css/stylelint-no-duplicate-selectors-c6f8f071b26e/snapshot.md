## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] ident[5,6] comma[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[5,12] block[10,12]
    prelude[0]: Ident[5,6] value="a"
    prelude[1]: Comma[6,7] value=","
    prelude[2]: Whitespace[7,8] value=" "
    prelude[3]: Ident[8,9] value="b"
    prelude[4]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
}
a,
b {
}

```

## prints {"mode":"copy"}: code

```
a {} a, b {}
```
