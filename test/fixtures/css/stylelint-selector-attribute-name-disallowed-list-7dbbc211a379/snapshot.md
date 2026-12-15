## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,8] delim[8,9] string[9,17|10,16] right-square-bracket[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[19,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,18] value="["
      value[0]: Ident[2,8] value="target"
      value[1]: Delim[8,9] value="="
      value[2]: String[9,17] value="_blank" value[10,16]
    prelude[2]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
a[target="_blank"] {
}

```

## prints {"mode":"copy"}: code

```
a[target="_blank"] { }
```
