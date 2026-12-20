## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,4] delim[4,5] ident[5,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[10,13]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,4] value="ul"
    prelude[3]: Delim[4,5] value="."
    prelude[4]: Ident[5,9] value="list"
    prelude[5]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
a ul.list {
}

```

## prints {"mode":"copy"}: code

```
a ul.list { }
```
