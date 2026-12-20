## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] whitespace[6,7] delim[7,8] ident[8,11] comma[11,12] whitespace[12,13] delim[13,14] ident[14,17] whitespace[17,18] delim[18,19] whitespace[19,20] ident[20,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[24,26]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="+"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Delim[7,8] value="."
    prelude[6]: Ident[8,11] value="baz"
    prelude[7]: Comma[11,12] value=","
    prelude[8]: Whitespace[12,13] value=" "
    prelude[9]: Delim[13,14] value="."
    prelude[10]: Ident[14,17] value="bar"
    prelude[11]: Whitespace[17,18] value=" "
    prelude[12]: Delim[18,19] value="+"
    prelude[13]: Whitespace[19,20] value=" "
    prelude[14]: Ident[20,23] value="baz"
    prelude[15]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo + .baz,
.bar + baz {
}

```

## prints {"mode":"copy"}: code

```
.foo + .baz, .bar + baz {}
```
