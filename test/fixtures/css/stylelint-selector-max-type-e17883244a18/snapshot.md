## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,10] comma[10,11] whitespace[11,12] ident[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[5,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,16] block[14,16]
      prelude[0]: Ident[7,10] value="div"
      prelude[1]: Comma[10,11] value=","
      prelude[2]: Whitespace[11,12] value=" "
      prelude[3]: Ident[12,13] value="a"
      prelude[4]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  div,
  a {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { div, a {} }
```
