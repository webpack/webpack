## tokenizes: tokens

```
ident[0,3] colon[3,4] colon[4,5] ident[5,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[12,15]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Colon[3,4] value=":"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Ident[5,11] value="shadow"
    prelude[4]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
div::shadow {
}

```

## prints {"mode":"copy"}: code

```
div::shadow { }
```
