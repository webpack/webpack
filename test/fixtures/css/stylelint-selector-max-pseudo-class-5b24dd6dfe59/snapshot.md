## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] colon[9,10] ident[10,15] colon[15,16] ident[16,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[22,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Colon[9,10] value=":"
    prelude[5]: Ident[10,15] value="first"
    prelude[6]: Colon[15,16] value=":"
    prelude[7]: Ident[16,21] value="focus"
    prelude[8]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
a::before:first:focus {
}

```

## prints {"mode":"copy"}: code

```
a::before:first:focus {}
```
