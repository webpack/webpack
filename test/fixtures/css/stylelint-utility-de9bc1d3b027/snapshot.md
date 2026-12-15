## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] ident[3,6] comma[6,7] whitespace[7,8] ident[8,9] colon[9,10] colon[10,11] ident[11,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="."
    prelude[3]: Ident[3,6] value="foo"
    prelude[4]: Comma[6,7] value=","
    prelude[5]: Whitespace[7,8] value=" "
    prelude[6]: Ident[8,9] value="b"
    prelude[7]: Colon[9,10] value=":"
    prelude[8]: Colon[10,11] value=":"
    prelude[9]: Ident[11,17] value="before"
    prelude[10]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a .foo,
b::before {
}

```

## prints {"mode":"copy"}: code

```
a .foo, b::before {}
```
