## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] whitespace[6,7] delim[7,8] ident[8,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] delim[14,15] whitespace[15,16] ident[16,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[12,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="+"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Delim[7,8] value="."
    prelude[6]: Ident[8,11] value="bar"
    prelude[7]: Whitespace[11,12] value=" "
    rules: QualifiedRule[14,22] block[20,22]
      prelude[0]: Delim[14,15] value="&"
      prelude[1]: Whitespace[15,16] value=" "
      prelude[2]: Ident[16,19] value="baz"
      prelude[3]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo + .bar {
  & baz {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo + .bar { & baz {} }
```
