## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] delim[5,6] whitespace[6,7] delim[7,8] ident[8,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,16] delim[16,17] whitespace[17,18] delim[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules[0]: QualifiedRule[5,14] block[12,14]
      prelude[0]: Delim[5,6] value="&"
      prelude[1]: Whitespace[6,7] value=" "
      prelude[2]: Delim[7,8] value="."
      prelude[3]: Ident[8,11] value="foo"
      prelude[4]: Whitespace[11,12] value=" "
    rules[1]: QualifiedRule[16,25] block[23,25]
      prelude[0]: Delim[16,17] value="&"
      prelude[1]: Whitespace[17,18] value=" "
      prelude[2]: Delim[18,19] value="."
      prelude[3]: Ident[19,22] value="bar"
      prelude[4]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  & .foo {
  }
  & .bar {
  }
}

```

## prints {"mode":"copy"}: code

```
a {
	& .foo {}
	& .bar {}
}
```
