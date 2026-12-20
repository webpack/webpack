## tokenizes: tokens

```
ident[0,3] whitespace[3,4] delim[4,5] ident[5,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[9,11]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Delim[4,5] value="."
    prelude[3]: Ident[5,8] value="foo"
    prelude[4]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
div .foo {
}

```

## prints {"mode":"copy"}: code

```
div .foo {}
```
