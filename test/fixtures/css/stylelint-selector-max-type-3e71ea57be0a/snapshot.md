## tokenizes: tokens

```
delim[0,1] ident[1,4] comma[4,5] whitespace[5,6] delim[6,7] ident[7,10] whitespace[10,11] delim[11,12] whitespace[12,13] ident[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[15,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Comma[4,5] value=","
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Delim[6,7] value="."
    prelude[5]: Ident[7,10] value="bar"
    prelude[6]: Whitespace[10,11] value=" "
    prelude[7]: Delim[11,12] value="+"
    prelude[8]: Whitespace[12,13] value=" "
    prelude[9]: Ident[13,14] value="a"
    prelude[10]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo,
.bar + a {
}

```

## prints {"mode":"copy"}: code

```
.foo, .bar + a {}
```
