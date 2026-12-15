## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] string[7,14|8,13] right-square-bracket[14,15] comma[15,16] whitespace[16,17] ident[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[19,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,15] value="["
      value[0]: Ident[2,6] value="href"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,14] value="place" value[8,13]
    prelude[2]: Comma[15,16] value=","
    prelude[3]: Whitespace[16,17] value=" "
    prelude[4]: Ident[17,18] value="a"
    prelude[5]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
a[href="place"],
a {
}

```

## prints {"mode":"copy"}: code

```
a[href='place'], a { }
```
