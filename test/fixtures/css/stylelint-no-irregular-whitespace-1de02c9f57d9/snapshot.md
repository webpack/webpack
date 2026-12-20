## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,8] delim[8,9] string[9,21|10,20] right-square-bracket[21,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[23,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,22] value="["
      value[0]: Ident[2,8] value="data-x"
      value[1]: Delim[8,9] value="="
      value[2]: String[9,21] value="foo    bar" value[10,20]
    prelude[2]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
a[data-x="foo    bar"] {
}

```

## prints {"mode":"copy"}: code

```
a[data-x='foo    bar'] {}
```
