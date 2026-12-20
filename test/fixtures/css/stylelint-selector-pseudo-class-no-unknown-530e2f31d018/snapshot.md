## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[19,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,18] value="-moz-placeholder"
    prelude[3]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
a:-moz-placeholder {
}

```

## prints {"mode":"copy"}: code

```
a:-moz-placeholder { }
```
