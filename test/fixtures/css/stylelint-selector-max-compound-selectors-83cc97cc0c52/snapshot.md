## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] ident[6,9] whitespace[9,10] delim[10,11] whitespace[11,12] delim[12,13] ident[13,20] delim[20,21] ident[21,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[29,31]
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
    prelude[10]: Delim[20,21] value="."
    prelude[11]: Ident[21,28] value="ignored"
    prelude[12]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo .bar > .ignored.ignored {
}

```

## prints {"mode":"copy"}: code

```
.foo .bar > .ignored.ignored {}
```
