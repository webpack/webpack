## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[4,14]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Whitespace[3,4] value=" "
    rules: QualifiedRule[6,12] block[10,12]
      prelude[0]: Ident[6,9] value="bar"
      prelude[1]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
foo {
  bar {
  }
}

```

## prints {"mode":"copy"}: code

```
foo { bar {} }
```
