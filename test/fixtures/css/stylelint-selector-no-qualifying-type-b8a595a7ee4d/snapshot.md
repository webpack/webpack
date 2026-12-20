## tokenizes: tokens

```
ident[0,3] colon[3,4] ident[4,9] whitespace[9,10] ident[10,11] left-square-bracket[11,12] ident[12,16] delim[16,17] string[17,24|18,23] right-square-bracket[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[26,29]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Colon[3,4] value=":"
    prelude[2]: Ident[4,9] value="hover"
    prelude[3]: Whitespace[9,10] value=" "
    prelude[4]: Ident[10,11] value="a"
    prelude[5]: SimpleBlock[11,25] value="["
      value[0]: Ident[12,16] value="href"
      value[1]: Delim[16,17] value="="
      value[2]: String[17,24] value="place" value[18,23]
    prelude[6]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
div:hover a[href="place"] {
}

```

## prints {"mode":"copy"}: code

```
div:hover a[href='place'] { }
```
