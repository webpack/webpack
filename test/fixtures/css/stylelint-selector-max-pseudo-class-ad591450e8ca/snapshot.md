## tokenizes: tokens

```
ident[0,5] colon[5,6] ident[6,19] colon[19,20] ident[20,29] colon[29,30] ident[30,35] whitespace[35,36] left-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[36,38]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Ident[6,19] value="first-of-type"
    prelude[3]: Colon[19,20] value=":"
    prelude[4]: Ident[20,29] value="read-only"
    prelude[5]: Colon[29,30] value=":"
    prelude[6]: Ident[30,35] value="hover"
    prelude[7]: Whitespace[35,36] value=" "
```

## prints {"mode":"beautify"}: code

```
input:first-of-type:read-only:hover {
}

```

## prints {"mode":"copy"}: code

```
input:first-of-type:read-only:hover {}
```
