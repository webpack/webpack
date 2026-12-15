## tokenizes: tokens

```
delim[0,1] ident[1,4] delim[4,5] whitespace[5,6] left-curly-bracket[6,7] right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[6,8]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Delim[4,5] value="*"
    prelude[3]: Whitespace[5,6] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo* {
}

```

## prints {"mode":"copy"}: code

```
.foo* {}
```
