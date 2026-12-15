## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] ident[6,9] whitespace[9,10] delim[10,11] whitespace[11,12] delim[12,13] ident[13,20] whitespace[20,21] delim[21,22] ident[22,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[30,32]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="."
    prelude[4]: Ident[6,9] value="bar"
    prelude[5]: Whitespace[9,10] value=" "
    prelude[6]: Delim[10,11] value=">"
    prelude[7]: Whitespace[11,12] value=" "
    prelude[8]: Delim[12,13] value="."
    prelude[9]: Ident[13,20] value="ignored"
    prelude[10]: Whitespace[20,21] value=" "
    prelude[11]: Delim[21,22] value="."
    prelude[12]: Ident[22,29] value="ignored"
    prelude[13]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo .bar > .ignored .ignored {
}

```

## prints {"mode":"copy"}: code

```
.foo .bar > .ignored .ignored {}
```
