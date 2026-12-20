## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] colon[16,17] whitespace[17,18] ident[18,21] right-parenthesis[21,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] ident[29,34] colon[34,35] whitespace[35,36] ident[36,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="supports" name[1,9] block[23,44]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,22] value="("
      value[0]: Ident[11,16] value="color"
      value[1]: Colon[16,17] value=":"
      value[2]: Whitespace[17,18] value=" "
      value[3]: Ident[18,21] value="red"
    prelude[2]: Whitespace[22,23] value=" "
    rules: QualifiedRule[25,42] block[27,42]
      prelude[0]: Ident[25,26] value="a"
      prelude[1]: Whitespace[26,27] value=" "
      declarations: Declaration[29,39] name="color" name[29,34] value[36,39]
        value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (color: red) {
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
@supports (color: red) { a { color: red; } }
```
