## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] whitespace[6,7] ident[7,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[11,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="~"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Ident[7,10] value="div"
    prelude[6]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo ~ div {
}

```

## prints {"mode":"copy"}: code

```
.foo ~ div {}
```
