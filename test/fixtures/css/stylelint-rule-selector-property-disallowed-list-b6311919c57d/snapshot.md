## tokenizes: tokens

```
ident[0,4] left-square-bracket[4,5] ident[5,13] right-square-bracket[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[15,30]
    prelude[0]: Ident[0,4] value="html"
    prelude[1]: SimpleBlock[4,14] value="["
      value: Ident[5,13] value="data-foo"
    prelude[2]: Whitespace[14,15] value=" "
    declarations: Declaration[17,27] name="color" name[17,22] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
html[data-foo] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
html[data-foo]{color:red}
```

## prints {"mode":"copy"}: code

```
html[data-foo] { color: red; }
```
