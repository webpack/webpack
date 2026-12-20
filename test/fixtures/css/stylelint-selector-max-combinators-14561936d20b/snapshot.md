## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,9] whitespace[9,10] delim[10,11] whitespace[11,12] delim[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[4,18]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Whitespace[3,4] value=" "
    rules: QualifiedRule[6,16] block[14,16]
      prelude[0]: Ident[6,9] value="bar"
      prelude[1]: Whitespace[9,10] value=" "
      prelude[2]: Delim[10,11] value=">"
      prelude[3]: Whitespace[11,12] value=" "
      prelude[4]: Delim[12,13] value="&"
      prelude[5]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
foo {
  bar > & {
  }
}

```

## prints {"mode":"copy"}: code

```
foo { bar > & {} }
```
