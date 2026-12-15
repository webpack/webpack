## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,12] right-parenthesis[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,17] at-keyword[17,23|18,23] whitespace[23,24] ident[24,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,32] ident[32,37] colon[37,38] whitespace[38,39] ident[39,42] semicolon[42,43] whitespace[43,45] right-curly-bracket[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="scope" name[1,6] block[14,48]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,13] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,12] value="foo"
    prelude[2]: Whitespace[13,14] value=" "
    rules: AtRule[17,46] name="media" name[18,23] block[28,46]
      prelude[0]: Whitespace[23,24] value=" "
      prelude[1]: Ident[24,27] value="all"
      prelude[2]: Whitespace[27,28] value=" "
      declarations: Declaration[32,42] name="color" name[32,37] value[39,42]
        value: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
@scope (.foo) {
  @media all {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.foo){@media all{color:red}}
```

## prints {"mode":"copy"}: code

```
@scope (.foo) {
	@media all {
		color: red;
	}
}
```
