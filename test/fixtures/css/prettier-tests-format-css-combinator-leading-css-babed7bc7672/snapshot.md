## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] delim[6,7] whitespace[7,8] delim[8,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,14] right-curly-bracket[14,15] whitespace[15,18] delim[18,19] comma[19,20] whitespace[20,21] delim[21,22] whitespace[22,23] delim[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,29] right-curly-bracket[29,30] whitespace[30,33] delim[33,34] whitespace[34,35] delim[35,36] whitespace[36,37] left-curly-bracket[37,38] whitespace[38,41] right-curly-bracket[41,42] whitespace[42,43] right-curly-bracket[43,44] whitespace[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules[0]: QualifiedRule[6,15] block[10,15]
      prelude[0]: Delim[6,7] value=">"
      prelude[1]: Whitespace[7,8] value=" "
      prelude[2]: Delim[8,9] value="*"
      prelude[3]: Whitespace[9,10] value=" "
    rules[1]: QualifiedRule[18,30] block[25,30]
      prelude[0]: Delim[18,19] value="&"
      prelude[1]: Comma[19,20] value=","
      prelude[2]: Whitespace[20,21] value=" "
      prelude[3]: Delim[21,22] value=">"
      prelude[4]: Whitespace[22,23] value=" "
      prelude[5]: Delim[23,24] value="*"
      prelude[6]: Whitespace[24,25] value=" "
    rules[2]: QualifiedRule[33,42] block[37,42]
      prelude[0]: Delim[33,34] value="+"
      prelude[1]: Whitespace[34,35] value=" "
      prelude[2]: Delim[35,36] value="*"
      prelude[3]: Whitespace[36,37] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  > * {
  }
  &,
  > * {
  }
  + * {
  }
}

```

## prints {"mode":"copy"}: code

```
a {
  > * {
  }
  &, > * {
  }
  + * {
  }
}

```
