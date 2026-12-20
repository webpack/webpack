## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] ident[6,9] delim[9,10] whitespace[10,11] delim[11,12] ident[12,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="/"
    prelude[4]: Ident[6,9] value="for"
    prelude[5]: Delim[9,10] value="/"
    prelude[6]: Whitespace[10,11] value=" "
    prelude[7]: Delim[11,12] value="."
    prelude[8]: Ident[12,15] value="bar"
    prelude[9]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo /for/ .bar {
}

```

## prints {"mode":"copy"}: code

```
.foo /for/ .bar {}
```
