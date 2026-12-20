## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] ident[6,10] delim[10,11] whitespace[11,12] delim[12,13] ident[13,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="/"
    prelude[4]: Ident[6,10] value="dEeP"
    prelude[5]: Delim[10,11] value="/"
    prelude[6]: Whitespace[11,12] value=" "
    prelude[7]: Delim[12,13] value="."
    prelude[8]: Ident[13,16] value="bar"
    prelude[9]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo /dEeP/ .bar {
}

```

## prints {"mode":"copy"}: code

```
.foo /dEeP/ .bar {}
```
