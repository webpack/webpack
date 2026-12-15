## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] delim[5,6] ident[6,9] comma[9,10] whitespace[10,11] delim[11,12] delim[12,13] ident[13,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,19] block[17,19]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Delim[5,6] value="."
      prelude[2]: Ident[6,9] value="foo"
      prelude[3]: Comma[9,10] value=","
      prelude[4]: Whitespace[10,11] value=" "
      prelude[5]: Delim[11,12] value="&"
      prelude[6]: Delim[12,13] value="."
      prelude[7]: Ident[13,16] value="bar"
      prelude[8]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  &.foo,
  &.bar {
  }
}

```

## prints {"mode":"copy"}: code

```
a { &.foo, &.bar {} }
```
