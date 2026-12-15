## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] colon[8,9] ident[9,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[5,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,22] block[20,22]
      prelude[0]: Delim[7,8] value="&"
      prelude[1]: Colon[8,9] value=":"
      prelude[2]: Ident[9,19] value="horizontal"
      prelude[3]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  &:horizontal {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { &:horizontal {} }
```
