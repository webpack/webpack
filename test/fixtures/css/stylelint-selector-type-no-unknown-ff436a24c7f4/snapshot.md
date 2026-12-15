## tokenizes: tokens

```
ident[0,18] delim[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[23,25]
    prelude[0]: Ident[0,18] value="my-other-namespace"
    prelude[1]: Delim[18,19] value="|"
    prelude[2]: Ident[19,22] value="tag"
    prelude[3]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
my-other-namespace|tag {
}

```

## prints {"mode":"copy"}: code

```
my-other-namespace|tag {}
```
