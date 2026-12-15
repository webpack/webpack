## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,27] colon[27,28] whitespace[28,29] ident[29,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="--bar" name[1,6] block[7,37]
    prelude: Whitespace[6,7] value=" "
    rules: AtRule[9,35] name="media" name[10,15] block[20,35]
      prelude[0]: Whitespace[15,16] value=" "
      prelude[1]: Ident[16,19] value="all"
      prelude[2]: Whitespace[19,20] value=" "
      declarations: Declaration[22,32] name="color" name[22,27] value[29,32]
        value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
@--bar {
  @media all {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@--bar{@media all{color:red}}
```

## prints {"mode":"copy"}: code

```
@--bar { @media all { color: red; } }
```
