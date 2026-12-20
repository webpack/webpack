## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,8] colon[8,9] ident[9,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[15,17]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,8] value="before"
    prelude[3]: Colon[8,9] value=":"
    prelude[4]: Ident[9,14] value="hover"
    prelude[5]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
::before:hover {
}

```

## prints {"mode":"copy"}: code

```
::before:hover {}
```
