## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] delim[3,4] ident[4,7] left-square-bracket[7,8] ident[8,12] delim[12,13] string[13,19|14,18] right-square-bracket[19,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[21,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,7] value="foo"
    prelude[5]: SimpleBlock[7,20] value="["
      value[0]: Ident[8,12] value="type"
      value[1]: Delim[12,13] value="="
      value[2]: String[13,19] value="text" value[14,18]
    prelude[6]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
.foo[type="text"] {
}

```

## prints {"mode":"copy"}: code

```
a, .foo[type="text"] {}
```
