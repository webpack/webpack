## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,15] delim[15,16] string[16,27|17,26] right-square-bracket[27,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[29,32]
    prelude[0]: SimpleBlock[0,28] value="["
      value[0]: Ident[1,15] value="data-attribute"
      value[1]: Delim[15,16] value="="
      value[2]: String[16,27] value="component" value[17,26]
    prelude[1]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
[data-attribute="component"] {
}

```

## prints {"mode":"copy"}: code

```
[data-attribute='component'] { }
```
