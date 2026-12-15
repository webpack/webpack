## tokenizes: tokens

```
ident[0,2] delim[2,3] ident[3,7] comma[7,8] whitespace[8,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[11,14]
    prelude[0]: Ident[0,2] value="ul"
    prelude[1]: Delim[2,3] value="."
    prelude[2]: Ident[3,7] value="list"
    prelude[3]: Comma[7,8] value=","
    prelude[4]: Whitespace[8,9] value=" "
    prelude[5]: Ident[9,10] value="a"
    prelude[6]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
ul.list,
a {
}

```

## prints {"mode":"copy"}: code

```
ul.list, a { }
```
