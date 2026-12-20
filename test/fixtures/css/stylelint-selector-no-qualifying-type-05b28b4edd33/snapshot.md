## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,5] delim[5,6] ident[6,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[11,14]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Ident[3,5] value="ul"
    prelude[4]: Delim[5,6] value="."
    prelude[5]: Ident[6,10] value="list"
    prelude[6]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
ul.list {
}

```

## prints {"mode":"copy"}: code

```
a, ul.list { }
```
