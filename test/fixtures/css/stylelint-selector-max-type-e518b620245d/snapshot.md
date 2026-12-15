## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] delim[8,9] ident[9,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[5,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,15] block[13,15]
      prelude[0]: Delim[7,8] value="&"
      prelude[1]: Delim[8,9] value="."
      prelude[2]: Ident[9,12] value="bar"
      prelude[3]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  &.bar {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { &.bar {} }
```
