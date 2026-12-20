## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,12] right-parenthesis[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="scope" name[1,6] block[14,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,13] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,12] value="foo"
    prelude[2]: Whitespace[13,14] value=" "
    declarations: Declaration[17,27] name="color" name[17,22] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
@scope (.foo) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@scope(.foo){color:red}
```

## prints {"mode":"copy"}: code

```
@scope (.foo) {
	color: red;
}
```
