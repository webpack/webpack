## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] colon[8,9] ident[9,14] comma[14,15] whitespace[15,16] delim[16,17] colon[17,18] ident[18,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[5,28]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,26] block[24,26]
      prelude[0]: Delim[7,8] value="&"
      prelude[1]: Colon[8,9] value=":"
      prelude[2]: Ident[9,14] value="hover"
      prelude[3]: Comma[14,15] value=","
      prelude[4]: Whitespace[15,16] value=" "
      prelude[5]: Delim[16,17] value="&"
      prelude[6]: Colon[17,18] value=":"
      prelude[7]: Ident[18,23] value="focus"
      prelude[8]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  &:hover,
  &:focus {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { &:hover, &:focus {} }
```
