## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] delim[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] delim[18,19] ident[19,22] whitespace[22,23] delim[23,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="media" name[1,6] block[11,29]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    prelude[2]: Whitespace[10,11] value=" "
    rules[0]: QualifiedRule[13,17] block[15,17]
      prelude[0]: Delim[13,14] value="&"
      prelude[1]: Whitespace[14,15] value=" "
    rules[1]: QualifiedRule[18,27] block[25,27]
      prelude[0]: Delim[18,19] value="."
      prelude[1]: Ident[19,22] value="foo"
      prelude[2]: Whitespace[22,23] value=" "
      prelude[3]: Delim[23,24] value="&"
      prelude[4]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
@media all {
  & {
  }
  .foo & {
  }
}

```

## prints {"mode":"copy"}: code

```
@media all { & {} .foo & {} }
```
