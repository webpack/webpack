## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] ident[5,8] whitespace[8,9] delim[9,10] whitespace[10,11] delim[11,12] ident[12,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,18] block[16,18]
      prelude[0]: Delim[4,5] value="."
      prelude[1]: Ident[5,8] value="foo"
      prelude[2]: Whitespace[8,9] value=" "
      prelude[3]: Delim[9,10] value="&"
      prelude[4]: Whitespace[10,11] value=" "
      prelude[5]: Delim[11,12] value="."
      prelude[6]: Ident[12,15] value="bar"
      prelude[7]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  .foo & .bar {
  }
}

```

## prints {"mode":"copy"}: code

```
a { .foo & .bar {} }
```
