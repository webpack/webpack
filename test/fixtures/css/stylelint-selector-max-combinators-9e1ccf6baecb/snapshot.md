## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[4,22]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Whitespace[3,4] value=" "
    rules: QualifiedRule[6,20] block[10,20]
      prelude[0]: Ident[6,9] value="bar"
      prelude[1]: Whitespace[9,10] value=" "
      rules: QualifiedRule[12,18] block[16,18]
        prelude[0]: Ident[12,15] value="baz"
        prelude[1]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
foo {
  bar {
    baz {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
foo { bar { baz {} } }
```
