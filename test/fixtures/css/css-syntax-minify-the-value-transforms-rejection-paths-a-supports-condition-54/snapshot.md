## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,19] colon[19,20] ident[20,26] right-parenthesis[26,27] left-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="supports" name[1,9] block[27,41]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,27] value="("
      value[0]: Ident[11,19] value="color"
      value[1]: Colon[19,20] value=":"
      value[2]: Ident[20,26] value="red"
    rules: QualifiedRule[28,40] block[29,40]
      prelude: Ident[28,29] value="a"
      declarations: Declaration[30,39] name="color" name[30,35] value[36,39]
        value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (col\6f r: r\65 d) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(color:red){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (col\6f r:r\65 d){a{color:red}}
```
