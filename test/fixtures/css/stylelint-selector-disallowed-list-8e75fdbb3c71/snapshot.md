## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,11] delim[11,12] string[12,15|13,14] right-square-bracket[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,16] value="["
      value[0]: Ident[2,11] value="data-auto"
      value[1]: Delim[11,12] value="="
      value[2]: String[12,15] value="1" value[13,14]
    prelude[2]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
a[data-auto="1"] {
}

```

## prints {"mode":"copy"}: code

```
a[data-auto="1"] {}
```
