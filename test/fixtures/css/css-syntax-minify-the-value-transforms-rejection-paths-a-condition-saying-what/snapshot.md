## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] whitespace[24,25] ident[25,28] whitespace[28,29] left-parenthesis[29,30] ident[30,37] colon[37,38] ident[38,42] right-parenthesis[42,43] left-curly-bracket[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,51] colon[51,52] ident[52,55] right-curly-bracket[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: AtRule[0,57] name="supports" name[1,9] block[43,57]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    prelude[2]: Whitespace[24,25] value=" "
    prelude[3]: Ident[25,28] value="and"
    prelude[4]: Whitespace[28,29] value=" "
    prelude[5]: SimpleBlock[29,43] value="("
      value[0]: Ident[30,37] value="display"
      value[1]: Colon[37,38] value=":"
      value[2]: Ident[38,42] value="grid"
    rules: QualifiedRule[44,56] block[45,56]
      prelude: Ident[44,45] value="a"
      declarations: Declaration[46,55] name="color" name[46,51] value[52,55]
        value: Ident[52,55] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) and (display: grid) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid) and (display:grid){a{color:red}}
```
