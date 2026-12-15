## tokenizes: tokens

```
delim[0,1] ident[1,4] left-square-bracket[4,5] ident[5,8] right-square-bracket[8,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] whitespace[12,13] left-square-bracket[13,14] ident[14,17] right-square-bracket[17,18] delim[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules[0]: QualifiedRule[0,12] block[10,12]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: SimpleBlock[4,9] value="["
      value: Ident[5,8] value="bar"
    prelude[3]: Whitespace[9,10] value=" "
  rules[1]: QualifiedRule[13,25] block[23,25]
    prelude[0]: SimpleBlock[13,18] value="["
      value: Ident[14,17] value="bar"
    prelude[1]: Delim[18,19] value="."
    prelude[2]: Ident[19,22] value="foo"
    prelude[3]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo[bar] {
}
[bar].foo {
}

```

## prints {"mode":"copy"}: code

```
.foo[bar] {} [bar].foo {}
```
