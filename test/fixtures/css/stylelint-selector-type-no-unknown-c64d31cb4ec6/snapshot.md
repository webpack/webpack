## tokenizes: tokens

```
ident[0,12] delim[12,13] ident[13,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Ident[0,12] value="my-namespace"
    prelude[1]: Delim[12,13] value="|"
    prelude[2]: Ident[13,16] value="tag"
    prelude[3]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
my-namespace|tag {
}

```

## prints {"mode":"copy"}: code

```
my-namespace|tag {}
```
