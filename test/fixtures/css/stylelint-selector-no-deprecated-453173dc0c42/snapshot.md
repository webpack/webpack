## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[11,13]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,10] value="backdrop"
    prelude[3]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
::backdrop {
}

```

## prints {"mode":"copy"}: code

```
::backdrop {}
```
