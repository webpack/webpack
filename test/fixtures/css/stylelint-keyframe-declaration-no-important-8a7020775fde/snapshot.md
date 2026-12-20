## tokenizes: tokens

```
at-keyword[0,14|1,14] whitespace[14,15] ident[15,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,31] whitespace[31,32] left-curly-bracket[32,33] whitespace[33,34] ident[34,40] colon[40,41] whitespace[41,42] dimension[42,45|42,43|43,45]integer whitespace[45,46] delim[46,47] ident[47,56] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] whitespace[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: AtRule[0,61] name="keyframes-non" name[1,14] block[25,61]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Ident[15,24] value="important"
    prelude[2]: Whitespace[24,25] value=" "
    rules: QualifiedRule[27,59] block[32,59]
      prelude[0]: Ident[27,31] value="from"
      prelude[1]: Whitespace[31,32] value=" "
      declarations: Declaration[34,56] name="margin" important name[34,40] value[42,45]
        value: Dimension[42,45] name="px" value=1 integer name[43,45] value[42,43]
```

## prints {"mode":"beautify"}: code

```
@keyframes-non important {
  from {
    margin: 1px !important;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes-non important{from{margin:1px!important}}
```

## prints {"mode":"copy"}: code

```
@keyframes-non important { from { margin: 1px !important; } }
```
