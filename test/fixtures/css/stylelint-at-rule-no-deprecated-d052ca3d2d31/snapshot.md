## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,9|5,9] whitespace[9,10] delim[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] at-keyword[18,23|19,23] whitespace[23,24] delim[24,25] ident[25,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules[0]: AtRule[4,17] name="nest" name[5,9] block[15,17]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: Delim[10,11] value="."
      prelude[2]: Ident[11,14] value="foo"
      prelude[3]: Whitespace[14,15] value=" "
    rules[1]: AtRule[18,31] name="nest" name[19,23] block[29,31]
      prelude[0]: Whitespace[23,24] value=" "
      prelude[1]: Delim[24,25] value="."
      prelude[2]: Ident[25,28] value="bar"
      prelude[3]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  @nest .foo {
  }
  @nest .bar {
  }
}

```

## prints {"mode":"minify"}: code

```
a{@nest .foo{}@nest .bar{}}
```

## prints {"mode":"copy"}: code

```
a { @nest .foo {} @nest .bar {} }
```
