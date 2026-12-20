## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,19|5,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,29] colon[29,30] whitespace[30,31] number[31,32]integer semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,35] name="starting-style" name[5,19] block[20,35]
      prelude: Whitespace[19,20] value=" "
      declarations: Declaration[22,32] name="opacity" name[22,29] value[31,32]
        value: Number[31,32] value=0 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  @starting-style {
    opacity: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{@starting-style{opacity:0}}
```

## prints {"mode":"copy"}: code

```
a { @starting-style { opacity: 0; } }
```
