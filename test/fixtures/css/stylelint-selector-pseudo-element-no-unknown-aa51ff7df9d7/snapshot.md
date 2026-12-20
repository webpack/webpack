## tokenizes: tokens

```
ident[0,2] colon[2,3] colon[3,4] ident[4,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[11,14]
    prelude[0]: Ident[0,2] value="li"
    prelude[1]: Colon[2,3] value=":"
    prelude[2]: Colon[3,4] value=":"
    prelude[3]: Ident[4,10] value="marker"
    prelude[4]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
li::marker {
}

```

## prints {"mode":"copy"}: code

```
li::marker { }
```
