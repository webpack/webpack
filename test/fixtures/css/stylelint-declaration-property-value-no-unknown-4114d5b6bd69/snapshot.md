## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,19|5,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,29] colon[29,30] whitespace[30,31] ident[31,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,38] name="starting-style" name[5,19] block[20,38]
      prelude: Whitespace[19,20] value=" "
      declarations: Declaration[22,35] name="padding" name[22,29] value[31,35]
        value: Ident[31,35] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  @starting-style {
    padding: auto;
  }
}

```

## prints {"mode":"minify"}: code

```
a{@starting-style{padding:auto}}
```

## prints {"mode":"copy"}: code

```
a { @starting-style { padding: auto; } }
```
