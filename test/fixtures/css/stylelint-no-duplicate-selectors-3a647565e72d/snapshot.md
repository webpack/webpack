## tokenizes: tokens

```
whitespace[0,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] right-curly-bracket[7,8] whitespace[8,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,16] ident[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules[0]: QualifiedRule[4,8] block[6,8]
    prelude[0]: Ident[4,5] value="a"
    prelude[1]: Whitespace[5,6] value=" "
  rules[1]: QualifiedRule[10,14] block[12,14]
    prelude[0]: Ident[10,11] value="b"
    prelude[1]: Whitespace[11,12] value=" "
  rules[2]: QualifiedRule[16,20] block[18,20]
    prelude[0]: Ident[16,17] value="a"
    prelude[1]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
}
b {
}
a {
}

```

## prints {"mode":"copy"}: code

```



 a {}
 b {}
 a {}
```
