## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] whitespace[6,7] ident[7,8] whitespace[8,9] delim[9,10] whitespace[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="+"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Ident[7,8] value="a"
    prelude[6]: Whitespace[8,9] value=" "
    prelude[7]: Delim[9,10] value="+"
    prelude[8]: Whitespace[10,11] value=" "
    prelude[9]: Ident[11,12] value="b"
    prelude[10]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo + a + b {
}

```

## prints {"mode":"copy"}: code

```
.foo + a + b {}
```
