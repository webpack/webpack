## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,14|10,13] ident[14,21] colon[21,22] ident[22,26] right-parenthesis[26,27] left-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="supports" name[1,9] block[27,41]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,27] name="not" name[10,13]
      value[0]: Ident[14,21] value="display"
      value[1]: Colon[21,22] value=":"
      value[2]: Ident[22,26] value="grid"
    rules: QualifiedRule[28,40] block[29,40]
      prelude: Ident[28,29] value="a"
      declarations: Declaration[30,39] name="color" name[30,35] value[36,39]
        value: Ident[36,39] value="red"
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
@supports not(display:grid){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports not(display:grid){a{color:red}}
```
