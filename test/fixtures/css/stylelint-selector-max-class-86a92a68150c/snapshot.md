## tokenizes: tokens

```
delim[0,1] ident[1,3] delim[3,4] ident[4,6] left-square-bracket[6,7] ident[7,15] right-square-bracket[15,16] colon[16,17] ident[17,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[23,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="ab"
    prelude[2]: Delim[3,4] value="."
    prelude[3]: Ident[4,6] value="cd"
    prelude[4]: SimpleBlock[6,16] value="["
      value: Ident[7,15] value="disabled"
    prelude[5]: Colon[16,17] value=":"
    prelude[6]: Ident[17,22] value="hover"
    prelude[7]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
.ab.cd[disabled]:hover {
}

```

## prints {"mode":"copy"}: code

```
.ab.cd[disabled]:hover {}
```
