## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] delim[12,13] ident[13,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    rules: QualifiedRule[12,19] block[17,19]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,16] value="foo"
      prelude[2]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
a::before {
  .foo {
  }
}

```

## prints {"mode":"copy"}: code

```
a::before { .foo {} }
```
