## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,9] whitespace[9,10] delim[10,11] whitespace[11,12] delim[12,13] whitespace[13,14] ident[14,17] whitespace[17,18] delim[18,19] whitespace[19,20] ident[20,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[4,29]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Whitespace[3,4] value=" "
    rules: QualifiedRule[6,27] block[25,27]
      prelude[0]: Ident[6,9] value="bar"
      prelude[1]: Whitespace[9,10] value=" "
      prelude[2]: Delim[10,11] value=">"
      prelude[3]: Whitespace[11,12] value=" "
      prelude[4]: Delim[12,13] value="&"
      prelude[5]: Whitespace[13,14] value=" "
      prelude[6]: Ident[14,17] value="baz"
      prelude[7]: Whitespace[17,18] value=" "
      prelude[8]: Delim[18,19] value="~"
      prelude[9]: Whitespace[19,20] value=" "
      prelude[10]: Ident[20,24] value="quux"
      prelude[11]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
foo {
  bar > & baz ~ quux {
  }
}

```

## prints {"mode":"copy"}: code

```
foo { bar > & baz ~ quux {} }
```
