## tokenizes: tokens

```
delim[0,1] ident[1,4] comma[4,5] whitespace[5,6] ident[6,9] whitespace[9,10] ident[10,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Comma[4,5] value=","
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Ident[6,9] value="bar"
    prelude[5]: Whitespace[9,10] value=" "
    prelude[6]: Ident[10,13] value="baz"
    prelude[7]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo,
bar baz {
}

```

## prints {"mode":"copy"}: code

```
.foo, bar baz {}
```
