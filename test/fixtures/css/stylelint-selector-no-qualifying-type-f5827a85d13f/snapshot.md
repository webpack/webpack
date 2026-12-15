## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] string[7,14|8,13] right-square-bracket[14,15] left-square-bracket[15,16] ident[16,20] delim[20,21] string[21,28|22,27] right-square-bracket[28,29] whitespace[29,30] left-curly-bracket[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[30,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,15] value="["
      value[0]: Ident[2,6] value="href"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,14] value="place" value[8,13]
    prelude[2]: SimpleBlock[15,29] value="["
      value[0]: Ident[16,20] value="data"
      value[1]: Delim[20,21] value="="
      value[2]: String[21,28] value="place" value[22,27]
    prelude[3]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
a[href="place"][data="place"] {
}

```

## prints {"mode":"copy"}: code

```
a[href='place'][data='place'] { }
```
