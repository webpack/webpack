## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] comment[7,16|9,14|7,9]/* whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[5,19] block[17,19]
    prelude[0]: Ident[5,6] value="a"
    prelude[1]: Whitespace[6,7] value=" "
    prelude[2]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
}
a /* foo */ {
}

```

## prints {"mode":"copy"}: code

```
a {} a /* foo */ {}
```
