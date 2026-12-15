## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] ident[3,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[7,9]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="."
    prelude[3]: Ident[3,6] value="foo"
    prelude[4]: Whitespace[6,7] value=" "
```

## prints {"mode":"beautify"}: code

```
a .foo {
}

```

## prints {"mode":"copy"}: code

```
a .foo {}
```
