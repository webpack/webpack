## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,7] delim[7,8] ident[8,14] right-square-bracket[14,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[16,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,15] value="["
      value[0]: Ident[2,7] value="title"
      value[1]: Delim[7,8] value="="
      value[2]: Ident[8,14] value="flower"
    prelude[2]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
a[title="flower"] {
}

```

## prints {"mode":"copy"}: code

```
a[title=flower] { }
```
