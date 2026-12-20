## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,13|6,11|4,6]/* whitespace[13,14] delim[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[14,18] block[16,18]
      prelude[0]: Delim[14,15] value="&"
      prelude[1]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  /* foo */
  & {
  }
}

```

## prints {"mode":"copy"}: code

```
a { /* foo */ & {} }
```
