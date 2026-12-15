## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] colon[5,6] colon[6,7] ident[7,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[2,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,16] block[14,16]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Colon[5,6] value=":"
      prelude[2]: Colon[6,7] value=":"
      prelude[3]: Ident[7,13] value="before"
      prelude[4]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  &::before {
  }
}

```

## prints {"mode":"copy"}: code

```
a { &::before {} }
```
