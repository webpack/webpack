## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,4] whitespace[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] whitespace[7,8] ident[8,9] comma[9,10] whitespace[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules[0]: QualifiedRule[0,7] block[5,7]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Ident[3,4] value="b"
    prelude[4]: Whitespace[4,5] value=" "
  rules[1]: QualifiedRule[8,15] block[13,15]
    prelude[0]: Ident[8,9] value="b"
    prelude[1]: Comma[9,10] value=","
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,12] value="a"
    prelude[4]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
b {
}
b,
a {
}

```

## prints {"mode":"copy"}: code

```
a, b {} b, a {}
```
