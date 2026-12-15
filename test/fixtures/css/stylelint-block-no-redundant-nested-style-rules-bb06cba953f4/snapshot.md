## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] delim[6,7] whitespace[7,8] delim[8,9] ident[9,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,15] block[13,15]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Whitespace[5,6] value=" "
      prelude[2]: Delim[6,7] value=">"
      prelude[3]: Whitespace[7,8] value=" "
      prelude[4]: Delim[8,9] value="."
      prelude[5]: Ident[9,12] value="foo"
      prelude[6]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  & > .foo {
  }
}

```

## prints {"mode":"copy"}: code

```
a { & > .foo {} }
```
