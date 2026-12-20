## tokenizes: tokens

```
ident[0,4] left-square-bracket[4,5] ident[5,13] right-square-bracket[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,26] colon[26,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[15,34]
    prelude[0]: Ident[0,4] value="html"
    prelude[1]: SimpleBlock[4,14] value="["
      value: Ident[5,13] value="data-foo"
    prelude[2]: Whitespace[14,15] value=" "
    declarations: Declaration[17,31] name="font-size" name[17,26] value[28,31]
      value: Dimension[28,31] name="px" value=1 integer name[29,31] value[28,29]
```

## prints {"mode":"beautify"}: code

```
html[data-foo] {
  font-size: 1px;
}

```

## prints {"mode":"minify"}: code

```
html[data-foo]{font-size:1px}
```

## prints {"mode":"copy"}: code

```
html[data-foo] { font-size: 1px; }
```
