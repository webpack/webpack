## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] colon[5,6] function[6,16|6,15] dimension[16,18|16,17|17,18]integer whitespace[18,19] delim[19,20] whitespace[20,21] number[21,22]integer right-parenthesis[22,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="A"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,26] block[24,26]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Colon[5,6] value=":"
      prelude[2]: Function[6,23] name="nth-child" name[6,15]
        value[0]: Dimension[16,18] name="n" value=3 integer name[17,18] value[16,17]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Delim[19,20] value="+"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Number[21,22] value=1 integer value[21,22]
      prelude[3]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
A {
  &:nth-child(3n + 1) {
  }
}

```

## prints {"mode":"copy"}: code

```
A { &:nth-child(3n + 1) {} }
```
