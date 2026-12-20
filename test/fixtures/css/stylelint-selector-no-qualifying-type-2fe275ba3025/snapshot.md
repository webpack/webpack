## tokenizes: tokens

```
ident[0,3] whitespace[3,4] delim[4,5] whitespace[5,6] ident[6,7] left-square-bracket[7,8] ident[8,12] delim[12,13] string[13,20|14,19] right-square-bracket[20,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[22,25]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Delim[4,5] value=">"
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Ident[6,7] value="a"
    prelude[5]: SimpleBlock[7,21] value="["
      value[0]: Ident[8,12] value="href"
      value[1]: Delim[12,13] value="="
      value[2]: String[13,20] value="place" value[14,19]
    prelude[6]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
div > a[href="place"] {
}

```

## prints {"mode":"copy"}: code

```
div > a[href='place'] { }
```
