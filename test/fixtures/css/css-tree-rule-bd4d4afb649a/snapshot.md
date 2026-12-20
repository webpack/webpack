## tokenizes: tokens

```
ident[0,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] at-keyword[11,26|12,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] ident[29,34] colon[34,35] whitespace[35,36] ident[36,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[9,44]
    prelude[0]: Ident[0,8] value="selector"
    prelude[1]: Whitespace[8,9] value=" "
    rules: AtRule[11,42] name="starting-style" name[12,26] block[27,42]
      prelude: Whitespace[26,27] value=" "
      declarations: Declaration[29,39] name="color" name[29,34] value[36,39]
        value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
selector {
  @starting-style {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
selector{@starting-style{color:red}}
```

## prints {"mode":"copy"}: code

```
selector { @starting-style { color: red; } }
```
