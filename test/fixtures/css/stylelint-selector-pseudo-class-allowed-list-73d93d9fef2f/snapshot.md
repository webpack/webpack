## tokenizes: tokens

```
ident[0,3] colon[3,4] ident[4,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[19,21]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Colon[3,4] value=":"
    prelude[2]: Ident[4,18] value="nth-LAST-child"
    prelude[3]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
div:nth-last-child {
}

```

## prints {"mode":"copy"}: code

```
div:nth-LAST-child {}
```
