## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,10] delim[10,11] string[11,33|12,32] right-square-bracket[33,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[35,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,34] value="["
      value[0]: Ident[2,10] value="data-foo"
      value[1]: Delim[10,11] value="="
      value[2]: String[11,33] value=":-webkit-full-screen" value[12,32]
    prelude[2]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
a[data-foo=":-webkit-full-screen"] {
}

```

## prints {"mode":"copy"}: code

```
a[data-foo=":-webkit-full-screen"] {}
```
