## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] string[7,14|8,13] right-square-bracket[14,15] colon[15,16] ident[16,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[22,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,15] value="["
      value[0]: Ident[2,6] value="href"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,14] value="place" value[8,13]
    prelude[2]: Colon[15,16] value=":"
    prelude[3]: Ident[16,21] value="hover"
    prelude[4]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
a[href="place"]:hover {
}

```

## prints {"mode":"copy"}: code

```
a[href='place']:hover { }
```
