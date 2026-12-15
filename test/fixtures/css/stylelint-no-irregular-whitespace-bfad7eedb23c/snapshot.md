## tokenizes: tokens

```
ident[0,5] left-square-bracket[5,6] ident[6,17] delim[17,18] string[18,27|19,26] right-square-bracket[27,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[29,31]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: SimpleBlock[5,28] value="["
      value[0]: Ident[6,17] value="placeholder"
      value[1]: Delim[17,18] value="="
      value[2]: String[18,27] value="foo bar" value[19,26]
    prelude[2]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
input[placeholder="foo bar"] {
}

```

## prints {"mode":"copy"}: code

```
input[placeholder="foo bar"] {}
```
