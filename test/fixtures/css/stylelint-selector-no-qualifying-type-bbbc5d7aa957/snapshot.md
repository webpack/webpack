## tokenizes: tokens

```
ident[0,2] delim[2,3] ident[3,7] whitespace[7,8] ident[8,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[10,13]
    prelude[0]: Ident[0,2] value="ul"
    prelude[1]: Delim[2,3] value="."
    prelude[2]: Ident[3,7] value="list"
    prelude[3]: Whitespace[7,8] value=" "
    prelude[4]: Ident[8,9] value="a"
    prelude[5]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
ul.list a {
}

```

## prints {"mode":"copy"}: code

```
ul.list a { }
```
