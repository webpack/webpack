## tokenizes: tokens

```
ident[0,7] delim[7,8] ident[8,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[12,14]
    prelude[0]: Ident[0,7] value="unknown"
    prelude[1]: Delim[7,8] value="|"
    prelude[2]: Ident[8,11] value="tag"
    prelude[3]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
unknown|tag {
}

```

## prints {"mode":"copy"}: code

```
unknown|tag {}
```
