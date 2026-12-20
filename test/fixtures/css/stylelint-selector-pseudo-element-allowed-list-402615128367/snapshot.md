## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,15] value="before-custom"
    prelude[3]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
::before-custom {
}

```

## prints {"mode":"copy"}: code

```
::before-custom {}
```
