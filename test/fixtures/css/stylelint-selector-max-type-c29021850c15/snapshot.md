## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] ident[8,11] comma[11,12] whitespace[12,13] ident[13,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[5,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,19] block[17,19]
      prelude[0]: Delim[7,8] value="."
      prelude[1]: Ident[8,11] value="baz"
      prelude[2]: Comma[11,12] value=","
      prelude[3]: Whitespace[12,13] value=" "
      prelude[4]: Ident[13,16] value="div"
      prelude[5]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  .baz,
  div {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { .baz, div {} }
```
