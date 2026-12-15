## tokenizes: tokens

```
delim[0,1] ident[1,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,15] delim[15,16] ident[16,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules[0]: QualifiedRule[0,14] block[12,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,12] value="u-m+"
  rules[1]: QualifiedRule[15,24] block[22,24]
    prelude[0]: Delim[15,16] value="."
    prelude[1]: Ident[16,21] value="u-m+"
    prelude[2]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
.u-m\00002b   {
}
.u-m\+ {
}

```

## prints {"mode":"copy"}: code

```
.u-m\00002b {} .u-m\+ {}
```
