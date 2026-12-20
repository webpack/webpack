## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,13] colon[13,14] colon[14,15] ident[15,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[22,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,13] value="first-child"
    prelude[3]: Colon[13,14] value=":"
    prelude[4]: Colon[14,15] value=":"
    prelude[5]: Ident[15,21] value="before"
    prelude[6]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
a:first-child::before {
}

```

## prints {"mode":"copy"}: code

```
a:first-child::before {}
```
