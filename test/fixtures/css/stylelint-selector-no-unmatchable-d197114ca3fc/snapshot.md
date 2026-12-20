## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] delim[12,13] ident[13,16] colon[16,17] ident[17,22] whitespace[22,23] delim[23,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[10,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    rules: QualifiedRule[12,27] block[25,27]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,16] value="foo"
      prelude[2]: Colon[16,17] value=":"
      prelude[3]: Ident[17,22] value="hover"
      prelude[4]: Whitespace[22,23] value=" "
      prelude[5]: Delim[23,24] value="&"
      prelude[6]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
a::before {
  .foo:hover & {
  }
}

```

## prints {"mode":"copy"}: code

```
a::before { .foo:hover & {} }
```
