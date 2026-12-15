## tokenizes: tokens

```
ident[0,2] delim[2,3] ident[3,7] whitespace[7,8] delim[8,9] whitespace[9,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[12,15]
    prelude[0]: Ident[0,2] value="ul"
    prelude[1]: Delim[2,3] value="."
    prelude[2]: Ident[3,7] value="list"
    prelude[3]: Whitespace[7,8] value=" "
    prelude[4]: Delim[8,9] value="~"
    prelude[5]: Whitespace[9,10] value=" "
    prelude[6]: Ident[10,11] value="a"
    prelude[7]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
ul.list ~ a {
}

```

## prints {"mode":"copy"}: code

```
ul.list ~ a { }
```
