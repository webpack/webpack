## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[5,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,13] block[11,13]
      prelude[0]: Ident[7,10] value="div"
      prelude[1]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  div {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { div {} }
```
