## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] whitespace[6,7] ident[7,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules[0]: QualifiedRule[0,6] block[4,6]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Whitespace[3,4] value=" "
  rules[1]: QualifiedRule[7,17] block[9,17]
    prelude[0]: Ident[7,8] value="a"
    prelude[1]: Whitespace[8,9] value=" "
    rules: QualifiedRule[11,15] block[13,15]
      prelude[0]: Ident[11,12] value="b"
      prelude[1]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
a b {
}
a {
  b {
  }
}

```

## prints {"mode":"copy"}: code

```
a b {} a { b {} }
```
