## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,16] value="nth-LAST-child"
    prelude[3]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
a:nth-last-child {
}

```

## prints {"mode":"copy"}: code

```
a:nth-LAST-child {}
```
