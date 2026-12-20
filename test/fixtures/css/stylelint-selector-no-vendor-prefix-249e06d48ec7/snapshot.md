## tokenizes: tokens

```
colon[0,1] ident[1,11] whitespace[11,12] ident[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,11] value="fullscreen"
    prelude[2]: Whitespace[11,12] value=" "
    prelude[3]: Ident[12,13] value="a"
    prelude[4]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
:fullscreen a {
}

```

## prints {"mode":"copy"}: code

```
:fullscreen a {}
```
