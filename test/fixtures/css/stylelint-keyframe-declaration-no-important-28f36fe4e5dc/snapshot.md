## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,36] colon[36,37] whitespace[37,38] dimension[38,41|38,39|39,41]integer semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="keyframes" name[1,10] block[21,46]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,20] value="important"
    prelude[2]: Whitespace[20,21] value=" "
    rules: QualifiedRule[23,44] block[28,44]
      prelude[0]: Ident[23,27] value="from"
      prelude[1]: Whitespace[27,28] value=" "
      declarations: Declaration[30,41] name="margin" name[30,36] value[38,41]
        value: Dimension[38,41] name="px" value=1 integer name[39,41] value[38,39]
```

## prints {"mode":"beautify"}: code

```
@keyframes important {
  from {
    margin: 1px;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes important{0%{margin:1px}}
```

## prints {"mode":"copy"}: code

```
@keyframes important { from { margin: 1px; } }
```
