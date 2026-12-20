## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] colon[8,9] ident[9,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[5,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,17] block[15,17]
      prelude[0]: Delim[7,8] value="&"
      prelude[1]: Colon[8,9] value=":"
      prelude[2]: Ident[9,14] value="hover"
      prelude[3]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  &:hover {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { &:hover {} }
```
