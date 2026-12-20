## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,13|6,11|4,6]/* whitespace[13,14] delim[14,15] whitespace[15,16] ident[16,17] comma[17,18] whitespace[18,19] comment[19,28|21,26|19,21]/* whitespace[28,29] delim[29,30] ident[30,33] whitespace[33,34] delim[34,35] whitespace[35,36] left-curly-bracket[36,37] right-curly-bracket[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[14,38] block[36,38]
      prelude[0]: Delim[14,15] value="&"
      prelude[1]: Whitespace[15,16] value=" "
      prelude[2]: Ident[16,17] value="a"
      prelude[3]: Comma[17,18] value=","
      prelude[4]: Whitespace[18,19] value=" "
      prelude[5]: Whitespace[28,29] value=" "
      prelude[6]: Delim[29,30] value="."
      prelude[7]: Ident[30,33] value="foo"
      prelude[8]: Whitespace[33,34] value=" "
      prelude[9]: Delim[34,35] value="&"
      prelude[10]: Whitespace[35,36] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  /* bar */
  & a, /* baz */
  .foo & {
  }
}

```

## prints {"mode":"copy"}: code

```
a { /* bar */ & a, /* baz */ .foo & {} }
```
