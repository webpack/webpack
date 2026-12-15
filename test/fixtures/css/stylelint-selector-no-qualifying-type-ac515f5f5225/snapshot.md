## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] whitespace[3,4] ident[4,5] left-square-bracket[5,6] ident[6,10] delim[10,11] string[11,18|12,17] right-square-bracket[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[20,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="~"
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Ident[4,5] value="a"
    prelude[5]: SimpleBlock[5,19] value="["
      value[0]: Ident[6,10] value="href"
      value[1]: Delim[10,11] value="="
      value[2]: String[11,18] value="place" value[12,17]
    prelude[6]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
a ~ a[href="place"] {
}

```

## prints {"mode":"copy"}: code

```
a ~ a[href='place'] { }
```
