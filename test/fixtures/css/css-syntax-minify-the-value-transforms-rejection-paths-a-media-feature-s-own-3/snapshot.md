## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] dimension[23,32|23,30|30,32]number right-parenthesis[32,33] left-curly-bracket[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="container" name[1,10] block[33,47]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,33] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Dimension[23,32] name="px" value=400.5 name[30,32] value[23,30]
    rules: QualifiedRule[34,46] block[35,46]
      prelude: Ident[34,35] value="a"
      declarations: Declaration[36,45] name="color" name[36,41] value[42,45]
        value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
@container card (width>0400.50px) {
  a {
    color: red;
  }
}
```

## prints {"mode":"minify"}: code

```
@container card (width>400.5px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@container card (width>0400.50px){a{color:red}}
```
