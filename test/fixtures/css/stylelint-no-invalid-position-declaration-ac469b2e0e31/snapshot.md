## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] at-keyword[17,23|18,23] whitespace[23,24] ident[24,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,35] colon[35,36] whitespace[36,37] ident[37,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="--bar-baz" name[1,10] block[15,45]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="qux"
    prelude[2]: Whitespace[14,15] value=" "
    rules: AtRule[17,43] name="media" name[18,23] block[28,43]
      prelude[0]: Whitespace[23,24] value=" "
      prelude[1]: Ident[24,27] value="all"
      prelude[2]: Whitespace[27,28] value=" "
      declarations: Declaration[30,40] name="color" name[30,35] value[37,40]
        value: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
@--bar-baz qux {
  @media all {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@--bar-baz qux{@media all{color:red}}
```

## prints {"mode":"copy"}: code

```
@--bar-baz qux { @media all { color: red; } }
```
