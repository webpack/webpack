## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] delim[12,13] colon[13,14] ident[14,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[10,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    rules: QualifiedRule[12,22] block[20,22]
      prelude[0]: Delim[12,13] value="&"
      prelude[1]: Colon[13,14] value=":"
      prelude[2]: Ident[14,19] value="hover"
      prelude[3]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
a::before {
  &:hover {
  }
}

```

## prints {"mode":"copy"}: code

```
a::before { &:hover {} }
```
