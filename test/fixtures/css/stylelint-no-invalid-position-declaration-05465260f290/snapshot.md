## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-parenthesis[11,12] ident[12,17] whitespace[17,18] delim[18,19] whitespace[19,20] dimension[20,24|20,22|22,24]integer right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,33] colon[33,34] whitespace[34,35] ident[35,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="container" name[1,10] block[26,41]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: SimpleBlock[11,25] value="("
      value[0]: Ident[12,17] value="width"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Delim[18,19] value=">"
      value[3]: Whitespace[19,20] value=" "
      value[4]: Dimension[20,24] name="em" value=10 integer name[22,24] value[20,22]
    prelude[2]: Whitespace[25,26] value=" "
    declarations: Declaration[28,38] name="color" name[28,33] value[35,38]
      value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
@container (width > 10em) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@container(width>10em){color:red}
```

## prints {"mode":"copy"}: code

```
@container (width > 10em) { color: red; }
```
