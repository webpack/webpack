## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] whitespace[7,8] delim[8,9] ident[9,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules[0]: QualifiedRule[0,7] block[5,7]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
  rules[1]: QualifiedRule[8,15] block[13,15]
    prelude[0]: Delim[8,9] value="."
    prelude[1]: Ident[9,12] value="foo"
    prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
}
.foo {
}

```

## prints {"mode":"copy"}: code

```
.foo {} .foo {}
```
