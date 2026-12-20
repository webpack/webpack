## tokenizes: tokens

```
ident[0,5] colon[5,6] ident[6,27] whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[28,30]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Ident[6,27] value="-ms-input-placeholder"
    prelude[3]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
input:-ms-input-placeholder {
}

```

## prints {"mode":"copy"}: code

```
input:-ms-input-placeholder {}
```
