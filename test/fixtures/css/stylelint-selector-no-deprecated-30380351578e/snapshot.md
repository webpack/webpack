## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,12] comma[12,13] whitespace[13,14] comment[14,23|16,21|14,16]/* whitespace[23,24] ident[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[26,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,12] value="focus-ring"
    prelude[3]: Comma[12,13] value=","
    prelude[4]: Whitespace[13,14] value=" "
    prelude[5]: Whitespace[23,24] value=" "
    prelude[6]: Ident[24,25] value="b"
    prelude[7]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
a:focus-ring, /* foo */
b {
}

```

## prints {"mode":"copy"}: code

```
a:focus-ring, /* foo */ b {}
```
