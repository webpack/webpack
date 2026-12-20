## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] whitespace[6,7] ident[7,8] whitespace[8,9] delim[9,10] whitespace[10,11] delim[11,12] ident[12,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value=">"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Ident[7,8] value="a"
    prelude[6]: Whitespace[8,9] value=" "
    prelude[7]: Delim[9,10] value=">"
    prelude[8]: Whitespace[10,11] value=" "
    prelude[9]: Delim[11,12] value="."
    prelude[10]: Ident[12,15] value="bar"
    prelude[11]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo > a > .bar {
}

```

## prints {"mode":"copy"}: code

```
.foo > a > .bar {}
```
