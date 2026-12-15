## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,6] delim[6,7] ident[7,13] whitespace[13,14] ident[14,15] right-square-bracket[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[17,20]
    prelude[0]: SimpleBlock[0,16] value="["
      value[0]: Ident[1,6] value="frame"
      value[1]: Delim[6,7] value="="
      value[2]: Ident[7,13] value="hsides"
      value[3]: Whitespace[13,14] value=" "
      value[4]: Ident[14,15] value="i"
    prelude[1]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
[frame="hsides" i] {
}

```

## prints {"mode":"copy"}: code

```
[frame=hsides i] { }
```
