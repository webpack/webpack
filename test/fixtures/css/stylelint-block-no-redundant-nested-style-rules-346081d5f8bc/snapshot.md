## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] left-curly-bracket[6,7] right-curly-bracket[7,8] whitespace[8,9] delim[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[2,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules[0]: QualifiedRule[4,8] block[6,8]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Whitespace[5,6] value=" "
    rules[1]: QualifiedRule[9,13] block[11,13]
      prelude[0]: Delim[9,10] value="&"
      prelude[1]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  & {
  }
  & {
  }
}

```

## prints {"mode":"copy"}: code

```
a { & {} & {} }
```
