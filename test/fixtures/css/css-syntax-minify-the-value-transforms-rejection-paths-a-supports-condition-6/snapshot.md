## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,13] whitespace[13,14] left-parenthesis[14,15] ident[15,22] colon[22,23] ident[23,27] right-parenthesis[27,28] left-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="supports" name[1,9] block[28,42]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,13] value="not"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: SimpleBlock[14,28] value="("
      value[0]: Ident[15,22] value="display"
      value[1]: Colon[22,23] value=":"
      value[2]: Ident[23,27] value="grid"
    rules: QualifiedRule[29,41] block[30,41]
      prelude: Ident[29,30] value="a"
      declarations: Declaration[31,40] name="color" name[31,36] value[37,40]
        value: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports not (display: grid) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports not (display:grid){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports not (display:grid){a{color:red}}
```
