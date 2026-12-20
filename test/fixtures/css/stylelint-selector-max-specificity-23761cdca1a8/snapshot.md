## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] ident[8,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[5,16]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,14] block[12,14]
      prelude[0]: Delim[7,8] value="."
      prelude[1]: Ident[8,11] value="bar"
      prelude[2]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  .bar {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { .bar {} }
```
