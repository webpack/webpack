## tokenizes: tokens

```
at-keyword[0,15|1,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,23] colon[23,24] ident[24,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="starting-style" name[1,15] block[16,30]
    prelude: Whitespace[15,16] value=" "
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@starting-style{color:red}
```

## prints {"mode":"copy"}: code

```
@starting-style { color:red; }
```
