## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,30] name="media" name[5,10] block[15,30]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: Ident[11,14] value="all"
      prelude[2]: Whitespace[14,15] value=" "
      declarations: Declaration[17,27] name="color" name[17,22] value[24,27]
        value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  @media all {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{@media all{color:red}}
```

## prints {"mode":"copy"}: code

```
a { @media all { color: red; } }
```
