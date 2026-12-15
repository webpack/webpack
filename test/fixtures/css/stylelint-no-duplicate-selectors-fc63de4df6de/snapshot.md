## tokenizes: tokens

```
delim[0,1] ident[1,4] delim[4,5] ident[5,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] whitespace[11,12] delim[12,13] ident[13,16] delim[16,17] ident[17,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules[0]: QualifiedRule[0,11] block[9,11]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Delim[4,5] value="."
    prelude[3]: Ident[5,8] value="bar"
    prelude[4]: Whitespace[8,9] value=" "
  rules[1]: QualifiedRule[12,23] block[21,23]
    prelude[0]: Delim[12,13] value="."
    prelude[1]: Ident[13,16] value="bar"
    prelude[2]: Delim[16,17] value="."
    prelude[3]: Ident[17,20] value="foo"
    prelude[4]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo.bar {
}
.bar.foo {
}

```

## prints {"mode":"copy"}: code

```
.foo.bar {} .bar.foo {}
```
