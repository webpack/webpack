## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,4] delim[4,5] string[5,8|6,7] right-square-bracket[8,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,9] value="["
      value[0]: Ident[2,4] value="id"
      value[1]: Delim[4,5] value="="
      value[2]: String[5,8] value=" " value[6,7]
    prelude[2]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
a[id=" "] {
}

```

## prints {"mode":"copy"}: code

```
a[id=" "] {}
```
