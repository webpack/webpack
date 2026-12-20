## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] delim[2,3] right-square-bracket[3,4] whitespace[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[5,7]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,4] value="["
      value: Delim[2,3] value="="
    prelude[2]: Whitespace[4,5] value=" "
```

## prints {"mode":"beautify"}: code

```
a[=] {
}

```

## prints {"mode":"copy"}: code

```
a[=] {}
```
