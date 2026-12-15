## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Ident[0,3] value="svg"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,13] value="hatchPath"
    prelude[3]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
svg hatchPath {
}

```

## prints {"mode":"copy"}: code

```
svg hatchPath {}
```
