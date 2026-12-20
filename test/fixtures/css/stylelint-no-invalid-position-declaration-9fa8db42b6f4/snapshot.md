## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,14] at-keyword[14,23|15,23] whitespace[23,24] left-parenthesis[24,25] ident[25,30] colon[30,31] whitespace[31,32] ident[32,35] right-parenthesis[35,36] whitespace[36,37] left-curly-bracket[37,38] whitespace[38,41] ident[41,46] colon[46,47] whitespace[47,48] ident[48,51] semicolon[51,52] whitespace[52,54] right-curly-bracket[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: AtRule[0,57] name="media" name[1,6] block[11,57]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    prelude[2]: Whitespace[10,11] value=" "
    rules: AtRule[14,55] name="supports" name[15,23] block[37,55]
      prelude[0]: Whitespace[23,24] value=" "
      prelude[1]: SimpleBlock[24,36] value="("
        value[0]: Ident[25,30] value="color"
        value[1]: Colon[30,31] value=":"
        value[2]: Whitespace[31,32] value=" "
        value[3]: Ident[32,35] value="red"
      prelude[2]: Whitespace[36,37] value=" "
      declarations: Declaration[41,51] name="color" name[41,46] value[48,51]
        value: Ident[48,51] value="red"
```

## prints {"mode":"beautify"}: code

```
@media all {
  @supports (color: red) {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{@supports(color:red){color:red}}
```

## prints {"mode":"copy"}: code

```
@media all {
	@supports (color: red) {
		color: red;
	}
}
```
