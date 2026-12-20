## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,10] comma[10,11] whitespace[11,12] delim[12,13] ident[13,16] delim[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[5,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,20] block[18,20]
      prelude[0]: Ident[7,10] value="div"
      prelude[1]: Comma[10,11] value=","
      prelude[2]: Whitespace[11,12] value=" "
      prelude[3]: Delim[12,13] value="."
      prelude[4]: Ident[13,16] value="bar"
      prelude[5]: Delim[16,17] value="&"
      prelude[6]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  div,
  .bar& {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { div, .bar& {} }
```
