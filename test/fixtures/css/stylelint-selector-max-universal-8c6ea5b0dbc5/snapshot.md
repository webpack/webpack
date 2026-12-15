## tokenizes: tokens

```
delim[0,1] ident[1,4] comma[4,5] whitespace[5,6] delim[6,7] ident[7,10] comma[10,11] whitespace[11,12] delim[12,13] delim[13,14] ident[14,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Comma[4,5] value=","
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Delim[6,7] value="."
    prelude[5]: Ident[7,10] value="bar"
    prelude[6]: Comma[10,11] value=","
    prelude[7]: Whitespace[11,12] value=" "
    prelude[8]: Delim[12,13] value="*"
    prelude[9]: Delim[13,14] value="."
    prelude[10]: Ident[14,17] value="baz"
    prelude[11]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo,
.bar,
*.baz {
}

```

## prints {"mode":"copy"}: code

```
.foo, .bar, *.baz {}
```
