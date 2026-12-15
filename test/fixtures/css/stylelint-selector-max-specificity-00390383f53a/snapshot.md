## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] ident[4,7] whitespace[7,8] ident[8,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="cd"
    prelude[2]: Whitespace[3,4] value=" "
    prelude[3]: Ident[4,7] value="div"
    prelude[4]: Whitespace[7,8] value=" "
    prelude[5]: Ident[8,12] value="span"
    prelude[6]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
.cd div span {
}

```

## prints {"mode":"copy"}: code

```
.cd div span {}
```
