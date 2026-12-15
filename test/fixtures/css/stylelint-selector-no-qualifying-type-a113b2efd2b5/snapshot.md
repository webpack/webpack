## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] delim[7,8] whitespace[8,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[11,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Delim[7,8] value=">"
    prelude[4]: Whitespace[8,9] value=" "
    prelude[5]: Ident[9,10] value="p"
    prelude[6]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
.class > p {
}

```

## prints {"mode":"copy"}: code

```
.class > p { }
```
