## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] delim[6,7] whitespace[7,8] delim[8,9] whitespace[9,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] delim[14,15] delim[15,16] ident[16,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] right-curly-bracket[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[4,28]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    rules: QualifiedRule[6,26] block[12,26]
      prelude[0]: Delim[6,7] value="&"
      prelude[1]: Whitespace[7,8] value=" "
      prelude[2]: Delim[8,9] value=">"
      prelude[3]: Whitespace[9,10] value=" "
      prelude[4]: Ident[10,11] value="a"
      prelude[5]: Whitespace[11,12] value=" "
      rules: QualifiedRule[14,24] block[22,24]
        prelude[0]: Delim[14,15] value="&"
        prelude[1]: Delim[15,16] value="."
        prelude[2]: Ident[16,21] value="class"
        prelude[3]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
div {
  & > a {
    &.class {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
div { & > a { &.class {} } }
```
