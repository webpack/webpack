## tokenizes: tokens

```
delim[0,1] ident[1,8] whitespace[8,9] delim[9,10] ident[10,13] whitespace[13,14] delim[14,15] ident[15,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[19,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,8] value="ignored"
    prelude[2]: Whitespace[8,9] value=" "
    prelude[3]: Delim[9,10] value="."
    prelude[4]: Ident[10,13] value="foo"
    prelude[5]: Whitespace[13,14] value=" "
    prelude[6]: Delim[14,15] value="."
    prelude[7]: Ident[15,18] value="bar"
    prelude[8]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
.ignored .foo .bar {
}

```

## prints {"mode":"copy"}: code

```
.ignored .foo .bar {}
```
