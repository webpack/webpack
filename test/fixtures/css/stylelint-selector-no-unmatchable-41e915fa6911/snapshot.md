## tokenizes: tokens

```
colon[0,1] ident[1,5] colon[5,6] ident[6,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[12,14]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="host"
    prelude[2]: Colon[5,6] value=":"
    prelude[3]: Ident[6,11] value="hover"
    prelude[4]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
:host:hover {
}

```

## prints {"mode":"copy"}: code

```
:host:hover {}
```
