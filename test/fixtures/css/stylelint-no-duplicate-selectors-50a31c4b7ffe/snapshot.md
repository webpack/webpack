## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,4] whitespace[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules[0]: QualifiedRule[0,7] block[5,7]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Ident[3,4] value="b"
    prelude[4]: Whitespace[4,5] value=" "
  rules[1]: QualifiedRule[8,12] block[10,12]
    prelude[0]: Ident[8,9] value="a"
    prelude[1]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
b {
}
a {
}

```

## prints {"mode":"copy"}: code

```
a, b {} a {}
```
