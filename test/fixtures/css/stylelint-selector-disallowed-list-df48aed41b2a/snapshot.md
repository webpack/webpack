## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] whitespace[6,7] comment[7,18|9,16|7,9]/* delim[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[23,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value=">"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Delim[18,19] value="."
    prelude[6]: Ident[19,22] value="bar"
    prelude[7]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo > /*comment*/.bar {
}

```

## prints {"mode":"copy"}: code

```
.foo > /*comment*/.bar {}
```
