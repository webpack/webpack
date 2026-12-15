## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] delim[3,4] ident[4,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[8,10]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,7] value="foo"
    prelude[5]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
.foo {
}

```

## prints {"mode":"copy"}: code

```
a, .foo {}
```
