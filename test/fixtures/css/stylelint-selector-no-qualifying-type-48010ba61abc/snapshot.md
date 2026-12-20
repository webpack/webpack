## tokenizes: tokens

```
ident[0,2] delim[2,3] ident[3,7] colon[7,8] colon[8,9] ident[9,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[16,19]
    prelude[0]: Ident[0,2] value="ul"
    prelude[1]: Delim[2,3] value="."
    prelude[2]: Ident[3,7] value="list"
    prelude[3]: Colon[7,8] value=":"
    prelude[4]: Colon[8,9] value=":"
    prelude[5]: Ident[9,15] value="before"
    prelude[6]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
ul.list::before {
}

```

## prints {"mode":"copy"}: code

```
ul.list::before { }
```
