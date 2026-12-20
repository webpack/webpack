## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] whitespace[6,7] ident[7,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[9,11]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value=">"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Ident[7,8] value="a"
    prelude[6]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo > a {
}

```

## prints {"mode":"copy"}: code

```
.foo > a {}
```
