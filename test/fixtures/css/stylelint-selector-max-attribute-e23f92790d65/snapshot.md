## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] whitespace[3,4] left-square-bracket[4,5] ident[5,8] right-square-bracket[8,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value=">"
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: SimpleBlock[4,9] value="["
      value: Ident[5,8] value="foo"
    prelude[5]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
a > [foo] {
}

```

## prints {"mode":"copy"}: code

```
a > [foo] {}
```
