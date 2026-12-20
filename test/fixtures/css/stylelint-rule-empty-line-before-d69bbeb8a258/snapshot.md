## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,6] comment[6,23|8,21|6,8]/* whitespace[23,25] ident[25,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[25,29] block[27,29]
    prelude[0]: Ident[25,26] value="a"
    prelude[1]: Whitespace[26,27] value="\n"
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
