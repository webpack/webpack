## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] ident[8,11] colon[11,12] ident[12,17] comma[17,18] whitespace[18,19] delim[19,20] colon[20,21] ident[21,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[5,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,29] block[27,29]
      prelude[0]: Delim[7,8] value="."
      prelude[1]: Ident[8,11] value="bar"
      prelude[2]: Colon[11,12] value=":"
      prelude[3]: Ident[12,17] value="hover"
      prelude[4]: Comma[17,18] value=","
      prelude[5]: Whitespace[18,19] value=" "
      prelude[6]: Delim[19,20] value="&"
      prelude[7]: Colon[20,21] value=":"
      prelude[8]: Ident[21,26] value="focus"
      prelude[9]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  .bar:hover,
  &:focus {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { .bar:hover, &:focus {} }
```
