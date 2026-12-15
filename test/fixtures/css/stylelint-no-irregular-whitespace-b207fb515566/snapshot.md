## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,7] delim[7,8] string[8,14|9,13] right-square-bracket[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,15] value="["
      value[0]: Ident[2,7] value="class"
      value[1]: Delim[7,8] value="="
      value[2]: String[8,14] value=" foo" value[9,13]
    prelude[2]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
a[class=" foo"] {
}

```

## prints {"mode":"copy"}: code

```
a[class=' foo'] {}
```
