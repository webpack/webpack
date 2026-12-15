## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] colon[8,9] ident[9,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] delim[18,19] colon[19,20] ident[20,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[5,30]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules[0]: QualifiedRule[7,17] block[15,17]
      prelude[0]: Delim[7,8] value="&"
      prelude[1]: Colon[8,9] value=":"
      prelude[2]: Ident[9,14] value="hover"
      prelude[3]: Whitespace[14,15] value=" "
    rules[1]: QualifiedRule[18,28] block[26,28]
      prelude[0]: Delim[18,19] value="&"
      prelude[1]: Colon[19,20] value=":"
      prelude[2]: Ident[20,25] value="focus"
      prelude[3]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  &:hover {
  }
  &:focus {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { &:hover {} &:focus {} }
```
