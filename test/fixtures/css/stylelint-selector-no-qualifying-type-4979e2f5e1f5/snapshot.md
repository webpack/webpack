## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] string[7,14|8,13] right-square-bracket[14,15] colon[15,16] colon[16,17] ident[17,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[24,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,15] value="["
      value[0]: Ident[2,6] value="href"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,14] value="place" value[8,13]
    prelude[2]: Colon[15,16] value=":"
    prelude[3]: Colon[16,17] value=":"
    prelude[4]: Ident[17,23] value="before"
    prelude[5]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
a[href="place"]::before {
}

```

## prints {"mode":"copy"}: code

```
a[href='place']::before { }
```
