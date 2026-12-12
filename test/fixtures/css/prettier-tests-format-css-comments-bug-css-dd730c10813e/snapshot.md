## tokenizes: tokens

```
comment[0,24|2,22|0,2]/* whitespace[24,25] delim[25,26] ident[26,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] right-curly-bracket[38,39] whitespace[39,40] end=40
```

## parses: tree

```
Stylesheet[24,40]
  rules: QualifiedRule[25,39] block[36,39]
    prelude[0]: Delim[25,26] value="."
    prelude[1]: Ident[26,35] value="glyphicon"
    prelude[2]: Whitespace[35,36] value=" "
```

## prints {"mode":"beautify"}: code

```
.glyphicon {}
```

## prints {"mode":"copy"}: code

```
/* Catchall baseclass */
.glyphicon {
}

```
