## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,6] comment[6,23|8,21|6,8]/* whitespace[23,24] ident[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[24,28] block[26,28]
    prelude[0]: Ident[24,25] value="a"
    prelude[1]: Whitespace[25,26] value="\n"
```

## prints {"mode":"beautify"}: code

```
b {
}

/* comment here*/
a {
}

```

## prints {"mode":"copy"}: code

```
b {}

/* comment here*/
a
{}
```
