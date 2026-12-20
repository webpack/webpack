## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] whitespace[8,9] delim[9,10] ident[10,13] whitespace[13,14] delim[14,15] whitespace[15,16] ident[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[5,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,20] block[18,20]
      prelude[0]: Delim[7,8] value="&"
      prelude[1]: Whitespace[8,9] value=" "
      prelude[2]: Delim[9,10] value="."
      prelude[3]: Ident[10,13] value="bar"
      prelude[4]: Whitespace[13,14] value=" "
      prelude[5]: Delim[14,15] value="+"
      prelude[6]: Whitespace[15,16] value=" "
      prelude[7]: Ident[16,17] value="a"
      prelude[8]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  & .bar + a {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { & .bar + a {} }
```
