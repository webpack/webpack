## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] whitespace[6,7] delim[7,8] ident[8,11] delim[11,12] ident[12,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] delim[19,20] ident[20,23] whitespace[23,24] delim[24,25] whitespace[25,26] delim[26,27] ident[27,30] delim[30,31] ident[31,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: QualifiedRule[0,18] block[16,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value=">"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Delim[7,8] value="."
    prelude[6]: Ident[8,11] value="baz"
    prelude[7]: Delim[11,12] value="."
    prelude[8]: Ident[12,15] value="bar"
    prelude[9]: Whitespace[15,16] value=" "
  rules[1]: QualifiedRule[19,37] block[35,37]
    prelude[0]: Delim[19,20] value="."
    prelude[1]: Ident[20,23] value="foo"
    prelude[2]: Whitespace[23,24] value=" "
    prelude[3]: Delim[24,25] value=">"
    prelude[4]: Whitespace[25,26] value=" "
    prelude[5]: Delim[26,27] value="."
    prelude[6]: Ident[27,30] value="bar"
    prelude[7]: Delim[30,31] value="."
    prelude[8]: Ident[31,34] value="baz"
    prelude[9]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo > .baz.bar {
}
.foo > .bar.baz {
}

```

## prints {"mode":"copy"}: code

```
.foo > .baz.bar {} .foo > .bar.baz {}
```
