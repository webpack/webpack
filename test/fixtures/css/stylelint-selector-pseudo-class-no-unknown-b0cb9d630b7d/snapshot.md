## tokenizes: tokens

```
colon[0,1] ident[1,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,12] value="placeholder"
    prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
:placeholder {
}

```

## prints {"mode":"copy"}: code

```
:placeholder {}
```
