## tokenizes: tokens

```
ident[0,3] comma[3,4] whitespace[4,5] ident[5,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] delim[11,12] whitespace[12,13] delim[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[9,23]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Comma[3,4] value=","
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Ident[5,8] value="bar"
    prelude[4]: Whitespace[8,9] value=" "
    rules: QualifiedRule[11,21] block[19,21]
      prelude[0]: Delim[11,12] value="&"
      prelude[1]: Whitespace[12,13] value=" "
      prelude[2]: Delim[13,14] value=">"
      prelude[3]: Whitespace[14,15] value=" "
      prelude[4]: Ident[15,18] value="foo"
      prelude[5]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
foo,
bar {
  & > foo {
  }
}

```

## prints {"mode":"copy"}: code

```
foo, bar { & > foo {} }
```
