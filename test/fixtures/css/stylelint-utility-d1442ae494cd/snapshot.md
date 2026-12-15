## tokenizes: tokens

```
whitespace[0,1] comment[1,24|3,22|1,3]/* whitespace[24,25] ident[25,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] whitespace[29,30] comment[30,52|32,50|30,32]/* whitespace[52,53] ident[53,54] whitespace[54,55] left-curly-bracket[55,56] whitespace[56,58] ident[58,59] whitespace[59,60] left-curly-bracket[60,61] right-curly-bracket[61,62] whitespace[62,63] comment[63,106|65,104|63,65]/* whitespace[106,107] right-curly-bracket[107,108] end=108
```

## parses: tree

```
Stylesheet[0,108]
  rules[0]: QualifiedRule[25,29] block[27,29]
    prelude[0]: Ident[25,26] value="a"
    prelude[1]: Whitespace[26,27] value=" "
  rules[1]: QualifiedRule[53,108] block[55,108]
    prelude[0]: Ident[53,54] value="a"
    prelude[1]: Whitespace[54,55] value=" "
    rules: QualifiedRule[58,62] block[60,62]
      prelude[0]: Ident[58,59] value="b"
      prelude[1]: Whitespace[59,60] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable */
a {
}
/* stylelint-enable */
a {
  b {
  } /* stylelint-disable-line block-no-empty */
}

```

## prints {"mode":"copy"}: code

```

/* stylelint-disable */
a {}
/* stylelint-enable */
a {
	b {} /* stylelint-disable-line block-no-empty */
}
```
