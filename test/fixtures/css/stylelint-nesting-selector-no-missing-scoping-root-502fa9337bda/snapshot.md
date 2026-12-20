## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] ident[5,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] delim[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] whitespace[15,16] right-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[2,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,17] block[9,17]
      prelude[0]: Delim[4,5] value="."
      prelude[1]: Ident[5,8] value="foo"
      prelude[2]: Whitespace[8,9] value=" "
      rules: QualifiedRule[11,15] block[13,15]
        prelude[0]: Delim[11,12] value="&"
        prelude[1]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  .foo {
    & {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
a { .foo { & {} } }
```
