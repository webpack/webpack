## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,18] colon[18,19] whitespace[19,20] ident[20,26] semicolon[26,27] whitespace[27,29] ident[29,42] colon[42,43] whitespace[43,44] ident[44,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,26] name="-moz-box-flex" name[5,18] value[20,26]
      value: Ident[20,26] value="revert"
    declarations[1]: Declaration[29,49] name="-moz-box-pack" name[29,42] value[44,49]
      value: Ident[44,49] value="start"
```

## prints {"mode":"beautify"}: code

```
a {
  -moz-box-flex: revert;
  -moz-box-pack: start;
}

```

## prints {"mode":"minify"}: code

```
a{-moz-box-flex:revert;-moz-box-pack:start}
```

## prints {"mode":"copy"}: code

```
a {
	-moz-box-flex: revert;
	-moz-box-pack: start;
}
```
