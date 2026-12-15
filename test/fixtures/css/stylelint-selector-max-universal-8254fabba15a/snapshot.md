## tokenizes: tokens

```
delim[0,1] delim[1,2] ident[2,5] whitespace[5,6] delim[6,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[8,10]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Delim[1,2] value="."
    prelude[2]: Ident[2,5] value="foo"
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Delim[6,7] value="*"
    prelude[5]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
*.foo * {
}

```

## prints {"mode":"copy"}: code

```
*.foo * {}
```
