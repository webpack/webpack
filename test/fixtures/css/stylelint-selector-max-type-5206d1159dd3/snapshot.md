## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,10] delim[10,11] comma[11,12] whitespace[12,13] ident[13,14] delim[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[5,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,18] block[16,18]
      prelude[0]: Ident[7,10] value="div"
      prelude[1]: Delim[10,11] value="&"
      prelude[2]: Comma[11,12] value=","
      prelude[3]: Whitespace[12,13] value=" "
      prelude[4]: Ident[13,14] value="a"
      prelude[5]: Delim[14,15] value="&"
      prelude[6]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  div&,
  a& {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { div&, a& {} }
```
