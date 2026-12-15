## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,8] colon[8,9] ident[9,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[21,23]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,8] value="before"
    prelude[3]: Colon[8,9] value=":"
    prelude[4]: Ident[9,20] value="first-child"
    prelude[5]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
::before:first-child {
}

```

## prints {"mode":"copy"}: code

```
::before:first-child {}
```
