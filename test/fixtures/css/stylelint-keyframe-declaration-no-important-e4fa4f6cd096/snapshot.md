## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] ident[31,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] ident[38,44] colon[44,45] whitespace[45,46] dimension[46,49|46,47|47,49]integer semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: AtRule[0,54] name="-webkit-keyframes" name[1,18] block[29,54]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,28] value="important"
    prelude[2]: Whitespace[28,29] value=" "
    rules: QualifiedRule[31,52] block[36,52]
      prelude[0]: Ident[31,35] value="from"
      prelude[1]: Whitespace[35,36] value=" "
      declarations: Declaration[38,49] name="margin" name[38,44] value[46,49]
        value: Dimension[46,49] name="px" value=1 integer name[47,49] value[46,47]
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes important {
  from {
    margin: 1px;
  }
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes important{0%{margin:1px}}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes important { from { margin: 1px; } }
```
