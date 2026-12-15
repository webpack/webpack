## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] colon[16,17] whitespace[17,18] ident[18,21] right-parenthesis[21,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,26] ident[26,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,35] colon[35,36] whitespace[36,37] ident[37,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] whitespace[43,45] ident[45,50] colon[50,51] whitespace[51,52] ident[52,56] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: AtRule[0,59] name="supports" name[1,9] block[23,59]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,22] value="("
      value[0]: Ident[11,16] value="color"
      value[1]: Colon[16,17] value=":"
      value[2]: Whitespace[17,18] value=" "
      value[3]: Ident[18,21] value="red"
    prelude[2]: Whitespace[22,23] value=" "
    rules: QualifiedRule[26,43] block[28,43]
      prelude[0]: Ident[26,27] value="a"
      prelude[1]: Whitespace[27,28] value=" "
      declarations: Declaration[30,40] name="color" name[30,35] value[37,40]
        value: Ident[37,40] value="red"
    declarations: Declaration[45,56] name="color" name[45,50] value[52,56]
      value: Ident[52,56] value="blue"
```

## prints {"mode":"beautify"}: code

```
@supports (color: red) {
  a {
    color: red;
  }
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
@supports(color:red){a{color:red}color:blue}
```

## prints {"mode":"copy"}: code

```
@supports (color: red) {
	a { color: red; }
	color: blue;
}
```
