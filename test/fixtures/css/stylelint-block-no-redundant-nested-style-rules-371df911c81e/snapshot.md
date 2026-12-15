## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] comment[6,19|8,17|6,8]/* whitespace[19,20] delim[20,21] ident[21,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,27] block[25,27]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Whitespace[5,6] value=" "
      prelude[2]: Whitespace[19,20] value=" "
      prelude[3]: Delim[20,21] value="."
      prelude[4]: Ident[21,24] value="foo"
      prelude[5]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  & /* comment */ .foo {
  }
}

```

## prints {"mode":"copy"}: code

```
a { & /* comment */ .foo {} }
```
