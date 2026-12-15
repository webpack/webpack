## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[0,5] block[4,5]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="."
    prelude[3]: Ident[3,4] value="b"
```

## prints {"mode":"beautify"}: code

```
a .b {
}

```

## prints {"mode":"copy"}: code

```
a .b{
```
