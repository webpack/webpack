## tokenizes: tokens

```
ident[0,5] colon[5,6] ident[6,14] colon[14,15] ident[15,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[21,23]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Ident[6,14] value="required"
    prelude[3]: Colon[14,15] value=":"
    prelude[4]: Ident[15,20] value="valid"
    prelude[5]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
input:required:valid {
}

```

## prints {"mode":"copy"}: code

```
input:required:valid {}
```
