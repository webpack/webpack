## tokenizes: tokens

```
delim[0,1] ident[1,4] comma[4,5] whitespace[5,6] ident[6,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[8,10]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="bar"
    prelude[2]: Comma[4,5] value=","
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Ident[6,7] value="a"
    prelude[5]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
.bar,
a {
}

```

## prints {"mode":"copy"}: code

```
.bar, a {}
```
