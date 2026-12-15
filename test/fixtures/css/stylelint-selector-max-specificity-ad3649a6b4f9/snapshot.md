## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] delim[4,5] ident[5,7] whitespace[7,8] ident[8,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="ab"
    prelude[2]: Whitespace[3,4] value=" "
    prelude[3]: Delim[4,5] value="."
    prelude[4]: Ident[5,7] value="cd"
    prelude[5]: Whitespace[7,8] value=" "
    prelude[6]: Ident[8,12] value="span"
    prelude[7]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
.ab .cd span {
}

```

## prints {"mode":"copy"}: code

```
.ab .cd span {}
```
