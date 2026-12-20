## tokenizes: tokens

```
delim[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,6] block[4,6]
    prelude[0]: Delim[0,1] value="&"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="a"
    prelude[3]: Whitespace[3,4] value=" "
```

## prints {"mode":"beautify"}: code

```
& a {
}

```

## prints {"mode":"copy"}: code

```
& a {}
```
