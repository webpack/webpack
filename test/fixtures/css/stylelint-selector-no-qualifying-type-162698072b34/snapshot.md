## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,7] right-square-bracket[7,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] delim[11,12] left-square-bracket[12,13] ident[13,22] right-square-bracket[22,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[9,28]
    prelude[0]: SimpleBlock[0,8] value="["
      value: Ident[1,7] value="target"
    prelude[1]: Whitespace[8,9] value=" "
    rules: QualifiedRule[11,26] block[24,26]
      prelude[0]: Delim[11,12] value="&"
      prelude[1]: SimpleBlock[12,23] value="["
        value: Ident[13,22] value="attribute"
      prelude[2]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
[target] {
  &[attribute] {
  }
}

```

## prints {"mode":"copy"}: code

```
[target] { &[attribute] {} }
```
