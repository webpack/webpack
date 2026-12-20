## tokenizes: tokens

```
ident[0,5] colon[5,6] ident[6,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Ident[0,5] value="label"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Ident[6,13] value="enabled"
    prelude[3]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
label:enabled {
}

```

## prints {"mode":"copy"}: code

```
label:enabled {}
```
