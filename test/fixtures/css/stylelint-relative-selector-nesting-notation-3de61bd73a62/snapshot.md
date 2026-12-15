## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] delim[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] delim[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[2,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,14] block[12,14]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Whitespace[5,6] value=" "
      prelude[2]: Delim[6,7] value=">"
      prelude[3]: Whitespace[7,8] value=" "
      prelude[4]: Ident[8,9] value="a"
      prelude[5]: Whitespace[9,10] value=" "
      prelude[6]: Delim[10,11] value="&"
      prelude[7]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  & > a & {
  }
}

```

## prints {"mode":"copy"}: code

```
a { & > a & {} }
```
