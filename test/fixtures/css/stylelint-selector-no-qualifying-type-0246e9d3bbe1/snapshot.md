## tokenizes: tokens

```
ident[0,2] delim[2,3] ident[3,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[8,11]
    prelude[0]: Ident[0,2] value="ul"
    prelude[1]: Delim[2,3] value="."
    prelude[2]: Ident[3,7] value="list"
    prelude[3]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
ul.list {
}

```

## prints {"mode":"copy"}: code

```
ul.list { }
```
