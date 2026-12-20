## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,4] comma[4,5] whitespace[5,6] ident[6,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[8,10]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value="\n"
    prelude[3]: Ident[3,4] value="a"
    prelude[4]: Comma[4,5] value=","
    prelude[5]: Whitespace[5,6] value="\n"
    prelude[6]: Ident[6,7] value="a"
    prelude[7]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
b,
a,
a {
}

```

## prints {"mode":"copy"}: code

```
b,
a,
a {}
```
