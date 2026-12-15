## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] whitespace[3,4] delim[4,5] ident[5,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[9,11]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value="\n"
    prelude[2]: Delim[2,3] value=">"
    prelude[3]: Whitespace[3,4] value="\n"
    prelude[4]: Delim[4,5] value="."
    prelude[5]: Ident[5,8] value="foo"
    prelude[6]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
a > .foo {
}

```

## prints {"mode":"copy"}: code

```
a
>
.foo {}
```
