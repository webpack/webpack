## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,13|6,11|4,6]/* whitespace[13,14] ident[14,15] comma[15,16] whitespace[16,17] comment[17,26|19,24|17,19]/* whitespace[26,27] delim[27,28] ident[28,31] whitespace[31,32] left-curly-bracket[32,33] right-curly-bracket[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[14,34] block[32,34]
      prelude[0]: Ident[14,15] value="a"
      prelude[1]: Comma[15,16] value=","
      prelude[2]: Whitespace[16,17] value=" "
      prelude[3]: Whitespace[26,27] value=" "
      prelude[4]: Delim[27,28] value="."
      prelude[5]: Ident[28,31] value="foo"
      prelude[6]: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  /* bar */
  a, /* baz */
  .foo {
  }
}

```

## prints {"mode":"copy"}: code

```
a { /* bar */ a, /* baz */ .foo {} }
```
