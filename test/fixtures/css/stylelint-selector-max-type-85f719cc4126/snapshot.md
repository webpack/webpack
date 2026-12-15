## tokenizes: tokens

```
ident[0,3] delim[3,4] ident[4,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[8,10]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Delim[3,4] value="."
    prelude[2]: Ident[4,7] value="foo"
    prelude[3]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
div.foo {
}

```

## prints {"mode":"copy"}: code

```
div.foo {}
```
