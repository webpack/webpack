## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,4] left-square-bracket[4,5] ident[5,9] delim[9,10] string[10,17|11,16] right-square-bracket[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[19,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Ident[3,4] value="a"
    prelude[4]: SimpleBlock[4,18] value="["
      value[0]: Ident[5,9] value="href"
      value[1]: Delim[9,10] value="="
      value[2]: String[10,17] value="place" value[11,16]
    prelude[5]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
a[href="place"] {
}

```

## prints {"mode":"copy"}: code

```
a, a[href='place'] { }
```
