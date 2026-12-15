## tokenizes: tokens

```
ident[0,1] delim[1,2] ident[2,7] left-square-bracket[7,8] ident[8,12] delim[12,13] string[13,20|14,19] right-square-bracket[20,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[22,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Delim[1,2] value="."
    prelude[2]: Ident[2,7] value="class"
    prelude[3]: SimpleBlock[7,21] value="["
      value[0]: Ident[8,12] value="data"
      value[1]: Delim[12,13] value="="
      value[2]: String[13,20] value="place" value[14,19]
    prelude[4]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
a.class[data="place"] {
}

```

## prints {"mode":"copy"}: code

```
a.class[data='place'] { }
```
