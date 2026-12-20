## tokenizes: tokens

```
delim[0,1] ident[1,4] comma[4,5] comment[5,18|7,16|5,7]/* delim[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[23,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Comma[4,5] value=","
    prelude[3]: Delim[18,19] value="."
    prelude[4]: Ident[19,22] value="bar"
    prelude[5]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo, /* .class, */
.bar {
}

```

## prints {"mode":"copy"}: code

```
.foo,/* .class, */.bar {}
```
