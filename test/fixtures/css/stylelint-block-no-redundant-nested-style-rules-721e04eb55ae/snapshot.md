## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,17|6,15|4,6]/* whitespace[17,18] delim[18,19] delim[19,20] ident[20,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[18,26] block[24,26]
      prelude[0]: Delim[18,19] value="&"
      prelude[1]: Delim[19,20] value="."
      prelude[2]: Ident[20,23] value="foo"
      prelude[3]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  /* comment */
  &.foo {
  }
}

```

## prints {"mode":"copy"}: code

```
a { /* comment */ &.foo {} }
```
