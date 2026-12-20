## tokenizes: tokens

```
ident[0,2] whitespace[2,3] ident[3,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[11,13]
    prelude[0]: Ident[0,2] value="ul"
    prelude[1]: Whitespace[2,3] value=" "
    prelude[2]: Ident[3,10] value="unknown"
    prelude[3]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
ul unknown {
}

```

## prints {"mode":"copy"}: code

```
ul unknown {}
```
