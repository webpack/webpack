## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] delim[6,7] ident[7,10] comma[10,11] whitespace[11,12] comment[12,21|14,19|12,14]/* whitespace[21,22] delim[22,23] whitespace[23,24] delim[24,25] ident[25,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,31] block[29,31]
      prelude[0]: Delim[4,5] value=">"
      prelude[1]: Whitespace[5,6] value=" "
      prelude[2]: Delim[6,7] value="."
      prelude[3]: Ident[7,10] value="foo"
      prelude[4]: Comma[10,11] value=","
      prelude[5]: Whitespace[11,12] value=" "
      prelude[6]: Whitespace[21,22] value=" "
      prelude[7]: Delim[22,23] value="+"
      prelude[8]: Whitespace[23,24] value=" "
      prelude[9]: Delim[24,25] value="."
      prelude[10]: Ident[25,28] value="baz"
      prelude[11]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  > .foo, /* bar */
  + .baz {
  }
}

```

## prints {"mode":"copy"}: code

```
a { > .foo, /* bar */ + .baz {} }
```
