## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,17] value="-moz-first-node"
    prelude[3]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a:-moz-first-node {
}

```

## prints {"mode":"copy"}: code

```
a:-moz-first-node {}
```
