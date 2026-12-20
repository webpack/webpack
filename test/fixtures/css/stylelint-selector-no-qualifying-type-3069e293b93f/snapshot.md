## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,8] right-square-bracket[8,9] left-square-bracket[9,10] ident[10,14] delim[14,15] string[15,22|16,21] right-square-bracket[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[24,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,9] value="["
      value: Ident[2,8] value="target"
    prelude[2]: SimpleBlock[9,23] value="["
      value[0]: Ident[10,14] value="data"
      value[1]: Delim[14,15] value="="
      value[2]: String[15,22] value="place" value[16,21]
    prelude[3]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
a[target][data="place"] {
}

```

## prints {"mode":"copy"}: code

```
a[target][data='place'] { }
```
