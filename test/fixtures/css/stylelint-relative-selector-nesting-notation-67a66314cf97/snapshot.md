## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] delim[5,6] whitespace[6,8] delim[8,9] ident[9,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] whitespace[15,17] delim[17,18] whitespace[18,20] delim[20,21] ident[21,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules[0]: QualifiedRule[5,15] block[13,15]
      prelude[0]: Delim[5,6] value=">"
      prelude[1]: Whitespace[6,8] value="  "
      prelude[2]: Delim[8,9] value="."
      prelude[3]: Ident[9,12] value="foo"
      prelude[4]: Whitespace[12,13] value=" "
    rules[1]: QualifiedRule[17,27] block[25,27]
      prelude[0]: Delim[17,18] value="+"
      prelude[1]: Whitespace[18,20] value="\n\t"
      prelude[2]: Delim[20,21] value="."
      prelude[3]: Ident[21,24] value="bar"
      prelude[4]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  > .foo {
  }
  + .bar {
  }
}

```

## prints {"mode":"copy"}: code

```
a {
	>  .foo {}
	+
	.bar {}
}
```
