## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,7] right-square-bracket[7,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] delim[11,12] delim[12,13] ident[13,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[9,23]
    prelude[0]: SimpleBlock[0,8] value="["
      value: Ident[1,7] value="target"
    prelude[1]: Whitespace[8,9] value=" "
    rules: QualifiedRule[11,21] block[19,21]
      prelude[0]: Delim[11,12] value="&"
      prelude[1]: Delim[12,13] value="."
      prelude[2]: Ident[13,18] value="class"
      prelude[3]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
[target] {
  &.class {
  }
}

```

## prints {"mode":"copy"}: code

```
[target] { &.class {} }
```
