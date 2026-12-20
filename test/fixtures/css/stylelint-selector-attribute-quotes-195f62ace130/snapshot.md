## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,11] delim[11,12] string[12,19|13,18] right-square-bracket[19,20] left-square-bracket[20,21] ident[21,33] right-square-bracket[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[35,38]
    prelude[0]: SimpleBlock[0,20] value="["
      value[0]: Ident[1,11] value="data-style"
      value[1]: Delim[11,12] value="="
      value[2]: String[12,19] value="value" value[13,18]
    prelude[1]: SimpleBlock[20,34] value="["
      value: Ident[21,33] value="data-loading"
    prelude[2]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
[data-style="value"][data-loading] {
}

```

## prints {"mode":"copy"}: code

```
[data-style='value'][data-loading] { }
```
