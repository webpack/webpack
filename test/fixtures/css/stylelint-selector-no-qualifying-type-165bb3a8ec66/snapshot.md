## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] whitespace[3,4] ident[4,6] delim[6,7] ident[7,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[12,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value=">"
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Ident[4,6] value="ul"
    prelude[5]: Delim[6,7] value="."
    prelude[6]: Ident[7,11] value="list"
    prelude[7]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
a > ul.list {
}

```

## prints {"mode":"copy"}: code

```
a > ul.list { }
```
