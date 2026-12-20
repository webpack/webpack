## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,4] colon[4,5] colon[5,6] ident[6,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value="\n"
    prelude[3]: Ident[3,4] value="b"
    prelude[4]: Colon[4,5] value=":"
    prelude[5]: Colon[5,6] value=":"
    prelude[6]: Ident[6,12] value="before"
    prelude[7]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
b::before {
}

```

## prints {"mode":"copy"}: code

```
a,
b::before {}
```
