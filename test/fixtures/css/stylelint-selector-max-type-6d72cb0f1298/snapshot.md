## tokenizes: tokens

```
ident[0,3] whitespace[3,4] delim[4,5] whitespace[5,6] ident[6,9] whitespace[9,10] delim[10,11] whitespace[11,12] ident[12,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Delim[4,5] value="+"
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Ident[6,9] value="bar"
    prelude[5]: Whitespace[9,10] value=" "
    prelude[6]: Delim[10,11] value="+"
    prelude[7]: Whitespace[11,12] value=" "
    prelude[8]: Ident[12,15] value="baz"
    prelude[9]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
foo + bar + baz {
}

```

## prints {"mode":"copy"}: code

```
foo + bar + baz {}
```
