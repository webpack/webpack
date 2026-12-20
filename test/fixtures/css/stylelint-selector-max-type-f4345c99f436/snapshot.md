## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] whitespace[6,7] delim[7,8] ident[8,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] delim[14,15] whitespace[15,16] delim[16,17] ident[17,20] whitespace[20,21] delim[21,22] whitespace[22,23] delim[23,24] ident[24,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] delim[30,31] whitespace[31,32] ident[32,35] whitespace[35,36] delim[36,37] whitespace[37,38] ident[38,41] whitespace[41,42] left-curly-bracket[42,43] right-curly-bracket[43,44] whitespace[44,45] right-curly-bracket[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[12,48]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="+"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Delim[7,8] value="."
    prelude[6]: Ident[8,11] value="bar"
    prelude[7]: Whitespace[11,12] value=" "
    rules: QualifiedRule[14,46] block[28,46]
      prelude[0]: Delim[14,15] value="&"
      prelude[1]: Whitespace[15,16] value=" "
      prelude[2]: Delim[16,17] value="."
      prelude[3]: Ident[17,20] value="baz"
      prelude[4]: Whitespace[20,21] value=" "
      prelude[5]: Delim[21,22] value="+"
      prelude[6]: Whitespace[22,23] value=" "
      prelude[7]: Delim[23,24] value="."
      prelude[8]: Ident[24,27] value="foo"
      prelude[9]: Whitespace[27,28] value=" "
      rules: QualifiedRule[30,44] block[42,44]
        prelude[0]: Delim[30,31] value="&"
        prelude[1]: Whitespace[31,32] value=" "
        prelude[2]: Ident[32,35] value="foo"
        prelude[3]: Whitespace[35,36] value=" "
        prelude[4]: Delim[36,37] value="+"
        prelude[5]: Whitespace[37,38] value=" "
        prelude[6]: Ident[38,41] value="bar"
        prelude[7]: Whitespace[41,42] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo + .bar {
  & .baz + .foo {
    & foo + bar {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
.foo + .bar { & .baz + .foo { & foo + bar {} } }
```
