## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] delim[7,8] whitespace[8,9] delim[9,10] ident[10,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="ABABA"
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Delim[7,8] value=">"
    prelude[4]: Whitespace[8,9] value=" "
    prelude[5]: Delim[9,10] value="."
    prelude[6]: Ident[10,13] value="bar"
    prelude[7]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
.ABABA > .bar {
}

```

## prints {"mode":"copy"}: code

```
.ABABA > .bar {}
```
