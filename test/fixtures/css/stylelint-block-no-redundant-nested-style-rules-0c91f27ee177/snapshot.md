## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] delim[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules[0]: AtRule[4,17] name="media" name[5,10] block[15,17]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: Ident[11,14] value="all"
      prelude[2]: Whitespace[14,15] value=" "
    rules[1]: QualifiedRule[18,22] block[20,22]
      prelude[0]: Delim[18,19] value="&"
      prelude[1]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  @media all {
  }
  & {
  }
}

```

## prints {"mode":"copy"}: code

```
a { @media all {} & {} }
```
