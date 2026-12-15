## tokenizes: tokens

```
delim[0,1] ident[1,8] left-curly-bracket[8,9] right-curly-bracket[9,10] whitespace[10,11] delim[11,12] ident[12,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules[0]: QualifiedRule[0,10] block[8,10]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,8] value="u-m+"
  rules[1]: QualifiedRule[11,25] block[23,25]
    prelude[0]: Delim[11,12] value="."
    prelude[1]: Ident[12,23] value="u-m+"
```

## prints {"mode":"beautify"}: code

```
.u-m\2b   {
}
.u-m\00002b   {
}

```

## prints {"mode":"copy"}: code

```
.u-m\2b {} .u-m\00002b {}
```
