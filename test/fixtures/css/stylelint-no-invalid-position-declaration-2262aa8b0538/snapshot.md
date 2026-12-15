## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,14] ident[14,19] colon[19,20] whitespace[20,21] ident[21,24] semicolon[24,25] whitespace[25,27] ident[27,32] colon[32,33] whitespace[33,34] ident[34,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="media" name[1,6] block[11,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    prelude[2]: Whitespace[10,11] value=" "
    declarations[0]: Declaration[14,24] name="color" name[14,19] value[21,24]
      value: Ident[21,24] value="red"
    declarations[1]: Declaration[27,38] name="color" name[27,32] value[34,38]
      value: Ident[34,38] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media all {
  color: red;
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
@media all{color:blue}
```

## prints {"mode":"copy"}: code

```
@media all {
	color: red;
	color: blue;
}
```
