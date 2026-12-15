## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,8] colon[8,9] colon[9,10] ident[10,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,8] value="before"
    prelude[3]: Colon[8,9] value=":"
    prelude[4]: Colon[9,10] value=":"
    prelude[5]: Ident[10,16] value="marker"
    prelude[6]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
::before::marker {
}

```

## prints {"mode":"copy"}: code

```
::before::marker {}
```
