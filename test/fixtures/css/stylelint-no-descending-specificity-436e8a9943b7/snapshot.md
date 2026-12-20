## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] whitespace[6,7] ident[7,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules[0]: QualifiedRule[0,6] block[4,6]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="a"
    prelude[3]: Whitespace[3,4] value=" "
  rules[1]: QualifiedRule[7,11] block[9,11]
    prelude[0]: Ident[7,8] value="a"
    prelude[1]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
b a {
}
a {
}

```

## prints {"mode":"copy"}: code

```
b a {} a {}
```
