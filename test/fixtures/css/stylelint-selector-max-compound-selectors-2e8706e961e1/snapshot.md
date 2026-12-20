## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-square-bracket[2,3] ident[3,7] delim[7,8] string[8,14|9,13] right-square-bracket[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: SimpleBlock[2,15] value="["
      value[0]: Ident[3,7] value="type"
      value[1]: Delim[7,8] value="="
      value[2]: String[8,14] value="text" value[9,13]
    prelude[3]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
a [type="text"] {
}

```

## prints {"mode":"copy"}: code

```
a [type="text"] {}
```
