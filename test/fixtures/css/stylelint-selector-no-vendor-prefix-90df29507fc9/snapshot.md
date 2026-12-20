## tokenizes: tokens

```
colon[0,1] ident[1,20] whitespace[20,21] ident[21,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[23,25]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,20] value="-webkit-full-screen"
    prelude[2]: Whitespace[20,21] value=" "
    prelude[3]: Ident[21,22] value="a"
    prelude[4]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
:-webkit-full-screen a {
}

```

## prints {"mode":"copy"}: code

```
:-webkit-full-screen a {}
```
