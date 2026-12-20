## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] colon[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Colon[9,10] value=":"
    prelude[5]: Ident[10,15] value="hover"
    prelude[6]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
a::before:hover {
}

```

## prints {"mode":"copy"}: code

```
a::before:hover {}
```
