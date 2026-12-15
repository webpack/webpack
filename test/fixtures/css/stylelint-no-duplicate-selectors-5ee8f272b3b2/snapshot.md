## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] whitespace[9,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[5,9] block[7,9]
    prelude[0]: Ident[5,6] value="a"
    prelude[1]: Whitespace[6,7] value=" "
  rules[2]: QualifiedRule[10,14] block[12,14]
    prelude[0]: Ident[10,11] value="b"
    prelude[1]: Whitespace[11,12] value=" "
  rules[3]: QualifiedRule[15,19] block[17,19]
    prelude[0]: Ident[15,16] value="b"
    prelude[1]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
}
a {
}
b {
}
b {
}

```

## prints {"mode":"copy"}: code

```
a {} a {} b {} b {}
```
