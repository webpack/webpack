## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="media" name[1,6] block[13,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,25] block[23,25]
      prelude[0]: Ident[15,18] value="foo"
      prelude[1]: Whitespace[18,19] value=" "
      prelude[2]: Ident[19,22] value="bar"
      prelude[3]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print {
  foo bar {
  }
}

```

## prints {"mode":"copy"}: code

```
@media print { foo bar {} }
```
