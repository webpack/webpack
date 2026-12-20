## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] string[7,14|8,13] right-square-bracket[14,15] whitespace[15,16] ident[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,15] value="["
      value[0]: Ident[2,6] value="href"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,14] value="place" value[8,13]
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Ident[16,17] value="a"
    prelude[4]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a[href="place"] a {
}

```

## prints {"mode":"copy"}: code

```
a[href='place'] a { }
```
