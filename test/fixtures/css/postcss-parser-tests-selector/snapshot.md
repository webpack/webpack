## tokenizes: tokens

```
whitespace[0,1] ident[1,2] comment[2,11|4,9|2,4]/* whitespace[11,12] ident[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] whitespace[16,18] ident[18,19] comment[19,29|21,27|19,21]/* ident[29,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] whitespace[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules[0]: QualifiedRule[1,16] block[14,16]
    prelude[0]: Ident[1,2] value="a"
    prelude[1]: Whitespace[11,12] value=" "
    prelude[2]: Ident[12,13] value="b"
    prelude[3]: Whitespace[13,14] value=" "
  rules[1]: QualifiedRule[18,33] block[31,33]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: Ident[29,30] value="b"
    prelude[2]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
a/* { } */ b {
}

a/* test */b {
}

```

## prints {"mode":"copy"}: code

```

a/* { } */ b {}

a/* test */b {}

```
