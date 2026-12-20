## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] delim[3,4] ident[4,7] whitespace[7,8] delim[8,9] whitespace[9,10] delim[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[15,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,7] value="foo"
    prelude[5]: Whitespace[7,8] value=" "
    prelude[6]: Delim[8,9] value=">"
    prelude[7]: Whitespace[9,10] value=" "
    prelude[8]: Delim[10,11] value="."
    prelude[9]: Ident[11,14] value="bar"
    prelude[10]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
.foo > .bar {
}

```

## prints {"mode":"copy"}: code

```
a, .foo > .bar {}
```
