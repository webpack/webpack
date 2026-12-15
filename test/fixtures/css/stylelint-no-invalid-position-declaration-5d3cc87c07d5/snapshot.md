## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,14] at-keyword[14,23|15,23] whitespace[23,24] left-parenthesis[24,25] ident[25,30] colon[30,31] whitespace[31,32] ident[32,35] right-parenthesis[35,36] whitespace[36,37] left-curly-bracket[37,38] whitespace[38,41] ident[41,42] whitespace[42,43] left-curly-bracket[43,44] whitespace[44,45] ident[45,50] colon[50,51] whitespace[51,52] ident[52,55] semicolon[55,56] whitespace[56,57] right-curly-bracket[57,58] whitespace[58,60] right-curly-bracket[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: AtRule[0,63] name="media" name[1,6] block[11,63]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    prelude[2]: Whitespace[10,11] value=" "
    rules: AtRule[14,61] name="supports" name[15,23] block[37,61]
      prelude[0]: Whitespace[23,24] value=" "
      prelude[1]: SimpleBlock[24,36] value="("
        value[0]: Ident[25,30] value="color"
        value[1]: Colon[30,31] value=":"
        value[2]: Whitespace[31,32] value=" "
        value[3]: Ident[32,35] value="red"
      prelude[2]: Whitespace[36,37] value=" "
      rules: QualifiedRule[41,58] block[43,58]
        prelude[0]: Ident[41,42] value="a"
        prelude[1]: Whitespace[42,43] value=" "
        declarations: Declaration[45,55] name="color" name[45,50] value[52,55]
          value: Ident[52,55] value="red"
```

## prints {"mode":"beautify"}: code

```
@media all {
  @supports (color: red) {
    a {
      color: red;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{@supports(color:red){a{color:red}}}
```

## prints {"mode":"copy"}: code

```
@media all {
	@supports (color: red) {
		a { color: red; }
	}
}
```
