## tokenizes: tokens

```
delim[0,1] delim[1,2] ident[2,5] whitespace[5,6] delim[6,7] whitespace[7,8] delim[8,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Delim[1,2] value="."
    prelude[2]: Ident[2,5] value="foo"
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Delim[6,7] value=">"
    prelude[5]: Whitespace[7,8] value=" "
    prelude[6]: Delim[8,9] value="*"
    prelude[7]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
*.foo > * {
}

```

## prints {"mode":"copy"}: code

```
*.foo > * {}
```
