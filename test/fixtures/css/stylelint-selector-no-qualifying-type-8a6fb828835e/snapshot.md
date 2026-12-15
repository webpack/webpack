## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] left-square-bracket[3,4] ident[4,8] delim[8,9] string[9,16|10,15] right-square-bracket[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="a"
    prelude[3]: SimpleBlock[3,17] value="["
      value[0]: Ident[4,8] value="href"
      value[1]: Delim[8,9] value="="
      value[2]: String[9,16] value="place" value[10,15]
    prelude[4]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a a[href="place"] {
}

```

## prints {"mode":"copy"}: code

```
a a[href='place'] { }
```
