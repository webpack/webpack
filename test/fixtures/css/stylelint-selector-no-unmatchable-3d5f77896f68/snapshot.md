## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,4] colon[4,5] colon[5,6] ident[6,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] delim[15,16] colon[16,17] ident[17,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[13,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Ident[3,4] value="a"
    prelude[4]: Colon[4,5] value=":"
    prelude[5]: Colon[5,6] value=":"
    prelude[6]: Ident[6,12] value="before"
    prelude[7]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,25] block[23,25]
      prelude[0]: Delim[15,16] value="&"
      prelude[1]: Colon[16,17] value=":"
      prelude[2]: Ident[17,22] value="hover"
      prelude[3]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
a::before {
  &:hover {
  }
}

```

## prints {"mode":"copy"}: code

```
a, a::before { &:hover {} }
```
