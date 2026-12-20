## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,10] delim[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[5,16]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,14] block[12,14]
      prelude[0]: Ident[7,10] value="div"
      prelude[1]: Delim[10,11] value="&"
      prelude[2]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  div& {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { div& {} }
```
