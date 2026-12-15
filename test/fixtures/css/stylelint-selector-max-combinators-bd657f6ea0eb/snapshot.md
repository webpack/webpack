## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,7] comma[7,8] whitespace[8,9] delim[9,10] ident[10,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,7] value="bar"
    prelude[3]: Comma[7,8] value=","
    prelude[4]: Whitespace[8,9] value=" "
    prelude[5]: Delim[9,10] value="."
    prelude[6]: Ident[10,13] value="baz"
    prelude[7]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
foo bar,
.baz {
}

```

## prints {"mode":"copy"}: code

```
foo bar, .baz {}
```
