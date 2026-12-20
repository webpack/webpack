## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] comma[5,6] whitespace[6,7] delim[7,8] ident[8,11] whitespace[11,12] comment[12,21|14,19|12,14]/* whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,24] block[22,24]
      prelude[0]: Ident[4,5] value="a"
      prelude[1]: Comma[5,6] value=","
      prelude[2]: Whitespace[6,7] value=" "
      prelude[3]: Delim[7,8] value="."
      prelude[4]: Ident[8,11] value="foo"
      prelude[5]: Whitespace[11,12] value=" "
      prelude[6]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  a, .foo /* bar */ {
  }
}

```

## prints {"mode":"copy"}: code

```
a { a, .foo /* bar */ {} }
```
