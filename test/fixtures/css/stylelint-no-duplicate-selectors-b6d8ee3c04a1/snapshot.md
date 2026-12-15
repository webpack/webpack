## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] ident[6,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] whitespace[12,14] delim[14,15] ident[15,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] whitespace[21,22] delim[22,23] ident[23,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] whitespace[29,30] delim[30,31] ident[31,34] whitespace[34,35] delim[35,36] ident[36,39] whitespace[39,40] left-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules[0]: QualifiedRule[0,12] block[10,12]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="."
    prelude[4]: Ident[6,9] value="bar"
    prelude[5]: Whitespace[9,10] value=" "
  rules[1]: QualifiedRule[14,21] block[19,21]
    prelude[0]: Delim[14,15] value="."
    prelude[1]: Ident[15,18] value="foo"
    prelude[2]: Whitespace[18,19] value=" "
  rules[2]: QualifiedRule[22,29] block[27,29]
    prelude[0]: Delim[22,23] value="."
    prelude[1]: Ident[23,26] value="bar"
    prelude[2]: Whitespace[26,27] value=" "
  rules[3]: QualifiedRule[30,42] block[40,42]
    prelude[0]: Delim[30,31] value="."
    prelude[1]: Ident[31,34] value="bar"
    prelude[2]: Whitespace[34,35] value=" "
    prelude[3]: Delim[35,36] value="."
    prelude[4]: Ident[36,39] value="foo"
    prelude[5]: Whitespace[39,40] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo .bar {
}
.foo {
}
.bar {
}
.bar .foo {
}

```

## prints {"mode":"copy"}: code

```
.foo .bar {}
 .foo {}
.bar {}
.bar .foo {}
```
