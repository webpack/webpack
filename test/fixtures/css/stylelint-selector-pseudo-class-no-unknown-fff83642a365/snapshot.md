## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,9] colon[9,10] colon[10,11] ident[11,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,9] value="unknown"
    prelude[3]: Colon[9,10] value=":"
    prelude[4]: Colon[10,11] value=":"
    prelude[5]: Ident[11,17] value="before"
    prelude[6]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a:unknown::before {
}

```

## prints {"mode":"copy"}: code

```
a:unknown::before { }
```
