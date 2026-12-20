## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,11] delim[11,12] ident[12,17] right-square-bracket[17,18] left-square-bracket[18,19] ident[19,31] right-square-bracket[31,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[33,36]
    prelude[0]: SimpleBlock[0,18] value="["
      value[0]: Ident[1,11] value="data-style"
      value[1]: Delim[11,12] value="="
      value[2]: Ident[12,17] value="value"
    prelude[1]: SimpleBlock[18,32] value="["
      value: Ident[19,31] value="data-loading"
    prelude[2]: Whitespace[32,33] value=" "
```

## prints {"mode":"beautify"}: code

```
[data-style="value"][data-loading] {
}

```

## prints {"mode":"copy"}: code

```
[data-style=value][data-loading] { }
```
