## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] colon[8,9] function[9,19|9,18] dimension[19,21|19,20|20,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] number[24,25]integer right-parenthesis[25,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[5,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,29] block[27,29]
      prelude[0]: Delim[7,8] value="&"
      prelude[1]: Colon[8,9] value=":"
      prelude[2]: Function[9,26] name="nth-child" name[9,18]
        value[0]: Dimension[19,21] name="n" value=3 integer name[20,21] value[19,20]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Delim[22,23] value="+"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Number[24,25] value=1 integer value[24,25]
      prelude[3]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  &:nth-child(3n + 1) {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { &:nth-child(3n + 1) {} }
```
